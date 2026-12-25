-- Plain blocks (commands, patterns, blanks to fill in) in the Econ101 kit's boxes.
-- ```{.text label="Fill in the blanks"} shows that label and a copy button;
-- a block without a label is shown as it is.
local count = 0

local function escape(text)
  return (text:gsub('&', '&amp;'):gsub('<', '&lt;'):gsub('>', '&gt;'))
end

function CodeBlock(block)
  if not (block.classes:includes('text') or block.classes:includes('sh')) then return nil end
  local label = block.attributes['label']
  local code = escape(block.text)
  if not label then
    return pandoc.RawBlock('html', '<div data-econ-kit>\n<pre>' .. code .. '</pre>\n</div>')
  end
  count = count + 1
  local id = 'block-' .. count
  return pandoc.RawBlock('html', '<div data-econ-kit>\n<div class="code"><div class="codebar"><span>' .. escape(label)
    .. '</span><button data-copy="' .. id .. '">Copy code</button></div><pre id="' .. id .. '">' .. code
    .. '</pre></div>\n</div>')
end
