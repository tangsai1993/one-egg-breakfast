# Design notes — One Egg, Seriously Upgraded

One egg is a constraint, so the upgrade has to come from a single
jar. Chili crisp fries the egg and then doubles as the sauce: the
crunchy red oil spooned over the yolk is the visual, and lime is the
one fresh note that stops the richness going heavy. "Night market in
ninety seconds" promises flavour far beyond the effort, which is the
whole pitch of the contest in one image.

Alternatives considered: a jammy egg over rice with soy and sesame
(comforting, but it quietly adds a second main ingredient), and a
whipped-egg soufflé omelette (impressive, but fussy for one egg).
Chili crisp keeps it to one pan, one jar, one squeeze.

Implementation: pure Node `main.ts`, no dependencies, written as a
short top-level script. It creates `MAKEFUN_OUTPUT_DIR` if needed,
writes the line to `entry.txt` there, and prints the same line.
