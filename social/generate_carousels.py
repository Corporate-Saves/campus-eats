"""Generate editable 1080 × 1350 noQue Instagram carousel slides."""

from html import escape
from pathlib import Path


OUT = Path(__file__).parent / "carousels"
PURPLE = "#60258f"
GOLD = "#d6a014"
CREAM = "#f8f4e9"
INK = "#291b33"
LILAC = "#eee4f6"

POSTS = [
    {
        "slug": "01-lunch-break-upgrade",
        "topic": "LUNCH BREAK UPGRADE",
        "cover": ("YOUR LUNCH", "BREAK", "UPGRADE."),
        "cover_sub": ("More time with your people.", "Less time in a canteen queue."),
        "problem": ("THE LINE", "EATS YOUR BREAK."),
        "problem_sub": ("You came for lunch.", "You stayed for the queue."),
        "steps": [("PREORDER", "Pick your food before the rush."), ("PICK UP", "Collect when it’s ready."), ("HANG OUT", "Spend the break with friends.")],
        "cta": ("BREAK TIME", "IS YOURS."),
        "cta_sub": ("noQue is coming to campuses.", "Join the early member list."),
        "caption": "Your lunch break deserves better than a queue. noQue is coming to campus canteens: preorder, pick up, and get back to your people. Join the early member list through the link in bio. #noQue #CampusLife #LunchBreak #CollegeFood",
    },
    {
        "slug": "02-queue-math",
        "topic": "QUEUE MATH",
        "cover": ("LESS QUEUE.", "MORE", "YOU."),
        "cover_sub": ("A better equation for", "the campus lunch break."),
        "problem": ("A BREAK", "ISN’T A LINE."),
        "problem_sub": ("That gap between classes?", "Keep it for actual lunch."),
        "steps": [("LESS WAITING", "Order before you walk over."), ("MORE EATING", "Grab food when it’s ready."), ("MORE CAMPUS", "Stay for the good part.")],
        "cta": ("DO THE", "LUNCH MATH."),
        "cta_sub": ("Bring noQue to your college.", "Join the early member list."),
        "caption": "Queue math never adds up when your break is short. Help bring noQue to your college. Add your email and college through the link in bio. #noQue #CampusCanteen #StudentLife #LunchBreak",
    },
    {
        "slug": "03-how-it-works",
        "topic": "HOW IT WORKS",
        "cover": ("LUNCH,", "WITHOUT", "THE LINE."),
        "cover_sub": ("The noQue plan is", "three steps long."),
        "problem": ("SAME FOOD.", "BETTER FLOW."),
        "problem_sub": ("Your campus canteen.", "Your schedule. Your break."),
        "steps": [("CHOOSE", "Preorder from your canteen."), ("COLLECT", "Pick up when it’s ready."), ("GO", "Make the most of your break.")],
        "cta": ("BE FIRST", "IN LINE."),
        "cta_sub": ("For the launch, obviously.", "Join the early member list."),
        "caption": "How noQue will work: choose food from your campus canteen, preorder, then collect when it’s ready. We’re launching soon. Join the early member list through the link in bio. #noQue #CollegeFood #CampusLife #Preorder",
    },
    {
        "slug": "04-group-chat-chaos",
        "topic": "CANTEEN CHAOS",
        "cover": ("WHO’S", "ORDERING", "WHAT?"),
        "cover_sub": ("Lunch plans deserve", "fewer messages."),
        "problem": ("KITNA TIME", "LAGEGA?"),
        "problem_sub": ("The classic canteen question.", "We know it too well."),
        "steps": [("ONE PLACE", "Browse your canteen options."), ("ONE ORDER", "Preorder before the rush."), ("ONE PICKUP", "Collect and get on with it.")],
        "cta": ("LESS CHAT.", "MORE CHAAT."),
        "cta_sub": ("Tell your batch about noQue.", "Join the early member list."),
        "caption": "“Kitna time lagega?” A question every campus group chat knows. noQue is being built for simpler canteen orders and more time together. Join the early member list through the link in bio. #noQue #CampusCanteen #CollegeLife #Chaat",
    },
    {
        "slug": "05-bring-it-to-campus",
        "topic": "YOUR CAMPUS NEXT",
        "cover": ("BRING", "NOQUE TO", "CAMPUS."),
        "cover_sub": ("The best lunch plan", "starts with your batch."),
        "problem": ("ONE COLLEGE", "AT A TIME."),
        "problem_sub": ("Show us where the", "lunch line needs an upgrade."),
        "steps": [("JOIN", "Add your email and college."), ("SHARE", "Get your batch on the list."), ("HEAR FIRST", "Get the launch heads-up.")],
        "cta": ("YOUR", "MOVE, CAMPUS."),
        "cta_sub": ("Get your college on our radar.", "Join the early member list."),
        "caption": "Want noQue at your college? Add your email and college to the early member list, then share with your batch. We’re planning launches college by college. Link in bio. #noQue #CampusLife #CollegeFood #StudentCommunity",
    },
]


def text_lines(lines, x, y, size, fill, weight=900, line_height=1.05, anchor="start"):
    return "".join(
        f'<text x="{x}" y="{y + i * size * line_height:.0f}" fill="{fill}" '
        f'font-size="{size}" font-weight="{weight}" text-anchor="{anchor}" '
        f'letter-spacing="-0.055em">{escape(line)}</text>'
        for i, line in enumerate(lines)
    )


def frame(inner, page, number, bg=PURPLE, fg=CREAM):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">
<rect width="1080" height="1350" fill="{bg}"/>
<g font-family="Inter, Arial, sans-serif">
<text x="74" y="99" fill="{fg}" font-size="48" font-weight="900" letter-spacing="-0.08em">no<tspan fill="{GOLD if bg == PURPLE else PURPLE}">Que</tspan></text>
<text x="1006" y="92" fill="{fg}" font-size="24" font-weight="800" text-anchor="end" letter-spacing="0.06em">{number:02d} / 04</text>
{inner}
<line x1="74" y1="1267" x2="1006" y2="1267" stroke="{fg}" stroke-opacity=".45" stroke-width="2"/>
<text x="74" y="1305" fill="{fg}" font-size="21" font-weight="800" letter-spacing="0.08em">PREORDER. SKIP QUEUE.</text>
<text x="1006" y="1305" fill="{fg}" font-size="21" font-weight="800" text-anchor="end">SWIPE →</text>
</g></svg>'''


def pill(label, x=74, y=169, bg=GOLD, fg=INK):
    width = max(260, 38 + len(label) * 17)
    return f'<rect x="{x}" y="{y}" width="{width}" height="54" rx="27" fill="{bg}"/><text x="{x+23}" y="{y+36}" fill="{fg}" font-size="23" font-weight="900" letter-spacing=".04em">{escape(label)}</text>'


def bowl(x=725, y=755, scale=1):
    return f'''<g transform="translate({x} {y}) scale({scale})">
<ellipse cx="0" cy="260" rx="160" ry="23" fill="{INK}" opacity=".18"/>
<path d="M-208 72 Q-192 258 0 258 Q192 258 208 72Z" fill="{GOLD}"/>
<ellipse cy="72" rx="208" ry="78" fill="#e8c1a9"/>
<ellipse cy="67" rx="180" ry="62" fill="#bf4d36"/>
<path d="M-118 35 Q-72 -43 -22 34 T79 25 T151 55 M-156 78 Q-100 8 -48 82 T60 75 T159 67 M-130 112 Q-63 39 -4 110 T113 96" fill="none" stroke="#f9df9d" stroke-width="18" stroke-linecap="round"/>
<path d="M-155 -70 L82 72 M-115 -89 L113 47" stroke="{INK}" stroke-width="13" stroke-linecap="round"/>
<path d="M-155 -70 L82 72 M-115 -89 L113 47" stroke="{GOLD}" stroke-width="8" stroke-linecap="round"/>
<ellipse cx="-95" cy="40" rx="25" ry="13" fill="#80a943" transform="rotate(28 -95 40)"/>
<ellipse cx="80" cy="21" rx="27" ry="14" fill="#80a943" transform="rotate(-24 80 21)"/>
<circle cx="26" cy="92" r="14" fill="#f8f4e9"/><circle cx="-41" cy="22" r="9" fill="#f8f4e9"/>
</g>'''


def cover(post, number):
    title = post["cover"]
    inner = f'''<circle cx="912" cy="324" r="188" fill="none" stroke="{CREAM}" stroke-opacity=".15" stroke-width="5"/>
<circle cx="912" cy="324" r="138" fill="none" stroke="{CREAM}" stroke-opacity=".15" stroke-width="5"/>
{pill(post["topic"])}
{text_lines(title[:2], 70, 362, 105, CREAM, line_height=1.01)}
<rect x="68" y="{363 + 2 * 105}" width="{min(920, max(460, len(title[2]) * 67))}" height="119" rx="5" fill="{GOLD}" transform="rotate(-2 68 {363 + 2 * 105})"/>
{text_lines((title[2],), 92, 660, 102, INK)}
<rect x="74" y="774" width="932" height="402" rx="32" fill="{CREAM}"/>
{text_lines(post["cover_sub"], 116, 885, 36, INK, weight=800, line_height=1.32)}
{bowl(763, 902, .78)}'''
    return frame(inner, post, number)


def problem(post, number):
    inner = f'''{pill("THE PROBLEM", bg=PURPLE, fg=CREAM)}
{text_lines(post["problem"], 72, 370, 92, PURPLE, line_height=1.08)}
<rect x="74" y="664" width="932" height="475" rx="34" fill="{PURPLE}"/>
<circle cx="886" cy="768" r="92" fill="{GOLD}"/>
<text x="886" y="797" fill="{INK}" font-size="94" font-weight="900" text-anchor="middle">!</text>
{text_lines(post["problem_sub"], 124, 846, 43, CREAM, weight=750, line_height=1.4)}
<text x="124" y="1074" fill="{GOLD}" font-size="28" font-weight="900" letter-spacing=".08em">SOUND FAMILIAR?</text>'''
    return frame(inner, post, number, CREAM, PURPLE)


def steps(post, number):
    rows = []
    for i, (heading, detail) in enumerate(post["steps"]):
        y = 329 + i * 270
        rows.append(f'''<rect x="74" y="{y}" width="932" height="226" rx="28" fill="{CREAM}"/>
<circle cx="158" cy="{y+77}" r="43" fill="{GOLD}"/>
<text x="158" y="{y+91}" fill="{INK}" font-size="36" font-weight="900" text-anchor="middle">{i+1}</text>
<text x="228" y="{y+88}" fill="{INK}" font-size="48" font-weight="900" letter-spacing="-.05em">{escape(heading)}</text>
<text x="228" y="{y+151}" fill="{PURPLE}" font-size="31" font-weight="600">{escape(detail)}</text>''')
    inner = f'''{pill("THE UPGRADE")}
{text_lines(("HERE’S THE PLAN.",), 72, 294, 68, CREAM)}
{''.join(rows)}'''
    return frame(inner, post, number)


def cta(post, number):
    inner = f'''<circle cx="931" cy="263" r="182" fill="none" stroke="{PURPLE}" stroke-opacity=".2" stroke-width="5"/>
{pill("YOUR TURN", bg=PURPLE, fg=CREAM)}
{text_lines(post["cta"], 72, 385, 105, INK, line_height=1.09)}
<rect x="74" y="665" width="932" height="438" rx="32" fill="{CREAM}"/>
{text_lines(post["cta_sub"], 119, 776, 43, INK, weight=800, line_height=1.35)}
<rect x="119" y="957" width="842" height="98" rx="19" fill="{PURPLE}"/>
<text x="540" y="1021" fill="{CREAM}" font-size="34" font-weight="900" text-anchor="middle" letter-spacing=".04em">JOIN WAITLIST · LINK IN BIO</text>
<text x="74" y="1174" fill="{INK}" font-size="25" font-weight="800">LAUNCHING SOON · COLLEGE BY COLLEGE</text>'''
    return frame(inner, post, number, GOLD, INK)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    captions = ["# noQue Instagram carousels", "", "Format: 1080 × 1350 (4:5). Upload slides in numbered order. Set the Instagram bio link to the noQue waitlist before posting.", ""]
    for post in POSTS:
        folder = OUT / post["slug"]
        folder.mkdir(exist_ok=True)
        for slide, render in enumerate((cover, problem, steps, cta), 1):
            (folder / f"{slide:02d}.svg").write_text(render(post, slide), encoding="utf-8")
        captions.extend((f"## {post['slug']}", "", post["caption"], ""))
    (OUT / "CAPTIONS.md").write_text("\n".join(captions), encoding="utf-8")


if __name__ == "__main__":
    main()
