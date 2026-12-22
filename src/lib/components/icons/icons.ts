// Bootstrap Icons (the set Atlas and client-lib use), inlined as SVG. Only the icons listed here end
// up in the build: add an import to use another one.
import arrowLeft from 'bootstrap-icons/icons/arrow-left.svg?raw';
import arrowRight from 'bootstrap-icons/icons/arrow-right.svg?raw';
import arrowUpRight from 'bootstrap-icons/icons/arrow-up-right.svg?raw';
import boxSeam from 'bootstrap-icons/icons/box-seam.svg?raw';
import boxes from 'bootstrap-icons/icons/boxes.svg?raw';
import broadcast from 'bootstrap-icons/icons/broadcast.svg?raw';
import building from 'bootstrap-icons/icons/building.svg?raw';
import calendarCheck from 'bootstrap-icons/icons/calendar-check.svg?raw';
import check2 from 'bootstrap-icons/icons/check2.svg?raw';
import chevronDown from 'bootstrap-icons/icons/chevron-down.svg?raw';
import clipboardCheck from 'bootstrap-icons/icons/clipboard-check.svg?raw';
import clockHistory from 'bootstrap-icons/icons/clock-history.svg?raw';
import cloudArrowDown from 'bootstrap-icons/icons/cloud-arrow-down.svg?raw';
import codeSlash from 'bootstrap-icons/icons/code-slash.svg?raw';
import diagram3 from 'bootstrap-icons/icons/diagram-3.svg?raw';
import fileEarmarkSpreadsheet from 'bootstrap-icons/icons/file-earmark-spreadsheet.svg?raw';
import github from 'bootstrap-icons/icons/github.svg?raw';
import hddRack from 'bootstrap-icons/icons/hdd-rack.svg?raw';
import headset from 'bootstrap-icons/icons/headset.svg?raw';
import layers from 'bootstrap-icons/icons/layers.svg?raw';
import lightningCharge from 'bootstrap-icons/icons/lightning-charge.svg?raw';
import list from 'bootstrap-icons/icons/list.svg?raw';
import lock from 'bootstrap-icons/icons/lock.svg?raw';
import moonStars from 'bootstrap-icons/icons/moon-stars.svg?raw';
import people from 'bootstrap-icons/icons/people.svg?raw';
import personWorkspace from 'bootstrap-icons/icons/person-workspace.svg?raw';
import plug from 'bootstrap-icons/icons/plug.svg?raw';
import puzzle from 'bootstrap-icons/icons/puzzle.svg?raw';
import robot from 'bootstrap-icons/icons/robot.svg?raw';
import rulers from 'bootstrap-icons/icons/rulers.svg?raw';
import search from 'bootstrap-icons/icons/search.svg?raw';
import server from 'bootstrap-icons/icons/server.svg?raw';
import shieldCheck from 'bootstrap-icons/icons/shield-check.svg?raw';
import sun from 'bootstrap-icons/icons/sun.svg?raw';
import xLg from 'bootstrap-icons/icons/x-lg.svg?raw';

export const icons = {
	'arrow-left': arrowLeft,
	'arrow-right': arrowRight,
	'arrow-up-right': arrowUpRight,
	'box-seam': boxSeam,
	boxes,
	broadcast,
	building,
	'calendar-check': calendarCheck,
	check2,
	'chevron-down': chevronDown,
	'clipboard-check': clipboardCheck,
	'clock-history': clockHistory,
	'cloud-arrow-down': cloudArrowDown,
	'code-slash': codeSlash,
	'diagram-3': diagram3,
	'file-earmark-spreadsheet': fileEarmarkSpreadsheet,
	github,
	'hdd-rack': hddRack,
	headset,
	layers,
	'lightning-charge': lightningCharge,
	list,
	lock,
	'moon-stars': moonStars,
	people,
	'person-workspace': personWorkspace,
	plug,
	puzzle,
	robot,
	rulers,
	search,
	server,
	'shield-check': shieldCheck,
	sun,
	'x-lg': xLg
} as const;

export type IconName = keyof typeof icons;
