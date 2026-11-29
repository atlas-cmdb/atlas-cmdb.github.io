// Bootstrap Icons (the set Atlas and client-lib use), inlined as SVG. Only the icons listed here end
// up in the build: add an import to use another one.
import arrowRight from 'bootstrap-icons/icons/arrow-right.svg?raw';
import arrowUpRight from 'bootstrap-icons/icons/arrow-up-right.svg?raw';
import boxes from 'bootstrap-icons/icons/boxes.svg?raw';
import boxSeam from 'bootstrap-icons/icons/box-seam.svg?raw';
import broadcast from 'bootstrap-icons/icons/broadcast.svg?raw';
import codeSlash from 'bootstrap-icons/icons/code-slash.svg?raw';
import diagram3 from 'bootstrap-icons/icons/diagram-3.svg?raw';
import github from 'bootstrap-icons/icons/github.svg?raw';
import hddRack from 'bootstrap-icons/icons/hdd-rack.svg?raw';
import puzzle from 'bootstrap-icons/icons/puzzle.svg?raw';
import shieldCheck from 'bootstrap-icons/icons/shield-check.svg?raw';

export const icons = {
	'arrow-right': arrowRight,
	'arrow-up-right': arrowUpRight,
	boxes,
	'box-seam': boxSeam,
	broadcast,
	'code-slash': codeSlash,
	'diagram-3': diagram3,
	github,
	'hdd-rack': hddRack,
	puzzle,
	'shield-check': shieldCheck
} as const;

export type IconName = keyof typeof icons;
