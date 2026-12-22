"""Check the rendered edition at a project subpath, including local exercises."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from threading import Thread
import json, os, shutil, sys
from playwright.sync_api import sync_playwright

key=json.loads(Path("course.config.json").read_text())["course"]
prefix=Path(sys.argv[1] if len(sys.argv)>1 else 'econ101-site')
os.chdir(prefix.parent)
server=ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler)
Thread(target=server.serve_forever,daemon=True).start()
origin=f'http://127.0.0.1:{server.server_port}/'
base=origin+prefix.name+'/'
errors=[]
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM') or shutil.which('google-chrome'))
    for width in (390,1440):
        p=browser.new_page(viewport=dict(width=width,height=900),reduced_motion='reduce')
        p.set_default_timeout(6000)
        p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort())
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
        p.goto(base)
        p.evaluate('document.fonts.ready')
        assert p.evaluate('document.documentElement.scrollWidth')<=width,(key,width)
        assert p.locator('#links a').count()==p.locator('main section').count()>0
        assert p.locator('.bar').count()==p.locator('nav.pager').count()==1
        assert not p.locator('footer, econ-reader, .md-footer, .footer-nav, .page-navigation').count()
        assert p.locator('nav.pager a').first.get_attribute('href').startswith('./')
        p.click('#search')
        assert p.locator('#finder').is_visible()
        p.click('#finder button')
        if key=='github':
            p.goto(base+'course.html#lesson-3')
            p.click('#createRepo')
            p.click('#fillExample')
            p.click('#saveEdit')
            assert p.locator('#reviewDone').is_visible()
        elif key=='ai':
            p.goto(base+'00_Start_Here/First_Task_In_15_Minutes.html')
            box=p.locator('li.task input').first
            box.check()
            p.reload()
            assert box.is_checked()
        elif key=='markdown':
            p.goto(base+'start-here/practice/')
            p.fill('#source','# Seminar note')
            p.wait_for_function("document.querySelector('#preview').textContent.includes('Seminar note')")
        elif key=='python':
            p.goto(base+'lessons/02-data/04-missing-types.html')
            assert p.locator('.codebar button').count()
            activity=p.locator('[data-widget=missing]')
            activity.locator('input[type=checkbox]').check()
            assert '2 of 3 values used · mean 21' in activity.inner_text()
        elif key=='latex':
            p.goto(base+'learn/troubleshooting/')
            p.locator("label:has([name=example][value='2'])").click()
            assert p.locator("[data-example='2']").is_visible()
        p.close()
    browser.close()
server.shutdown()
assert not errors, errors
print('Standalone reader checks passed',key)
