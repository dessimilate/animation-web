class DASHBOARD {
	private home = '/home'

	HOME_ANCHORS = {
		TOGGLE: 'toggle',
		LIST_TYPE_CHANGE: 'listTypeChange',
		SCROLL_TRIGGER: 'scrollTrigger',
		SLIDER: 'slider',
		MARQUEE: 'marquee'
	}

	HOME = this.home
	HOME_ANCHOR = this.home

	HOME_ANCHOR_TOGGLE = `${this.home}#${this.HOME_ANCHORS.TOGGLE}`
	HOME_ANCHOR_LIST_TYPE_CHANGE = `${this.home}#${this.HOME_ANCHORS.LIST_TYPE_CHANGE}`
	HOME_ANCHOR_SCROLL_TRIGGER = `${this.home}#${this.HOME_ANCHORS.SCROLL_TRIGGER}`
	HOME_ANCHOR_SLIDER = `${this.home}#${this.HOME_ANCHORS.SLIDER}`
	HOME_ANCHOR_MARQUEE = `${this.home}#${this.HOME_ANCHORS.MARQUEE}`
}

export const URLS = new DASHBOARD()
