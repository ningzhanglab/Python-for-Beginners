from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from install_reader import plain_side_notes


class SideNotes(unittest.TestCase):
    def test_quarto_layout_classes_leave_components_only(self):
        page = ('<main class="content page-columns page-full"><div data-econ-kit="" class="page-columns page-full">'
                '<div class="row page-columns page-full"><aside class="side">Note</aside></div></div></main>')
        self.assertEqual(plain_side_notes(page),
                         '<main class="content page-columns page-full"><div data-econ-kit="">'
                         '<div class="row"><aside class="side">Note</aside></div></div></main>')


if __name__ == "__main__":
    unittest.main()
