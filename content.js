console.log('bleeeh');


let gridRenderer = null;

const content = document.getElementById('content');
const observer = new MutationObserver((_mutations) => {
	gridRenderer = document.querySelector('#primary > ytd-rich-grid-renderer:first-child');

	if (gridRenderer) {
		const interval = setInterval(() => {
			const itemsPerRow = gridRenderer.style.getPropertyValue('--ytd-rich-grid-items-per-row');
			console.log(itemsPerRow);
			if (itemsPerRow === '1')
				clearInterval(interval);
			else {
				updateItemsPerRow();
				window.addEventListener('resize', () => updateItemsPerRow());
				Object.keys(window).forEach(key => {
					if (key.startsWith('on')

						&& !key.startsWith('onmouse')
						&& !key.startsWith('onpointer')
						&& !key.startsWith('onwheel')
						&& !key.startsWith('onblur')
						&& !key.startsWith('onfocus')
						&& !key.startsWith('onresize')
						&& !key.startsWith('onscroll')
					) {
						// console.log(key);
						window.addEventListener(key.slice(2), event => {
							const eventType = event?.data?.type;
							if (![
								'maze-utils:video-metadata-requested',
								'maze-utils:video-metadata-received',
							].includes(eventType) && event?.data?.source != 'sponsorblock')
								console.log(key, event);
						});
					}
				});
			}
		}, 1000);
		observer.disconnect();
	}
});
observer.observe(content, { childList: true, subtree: true });

function updateItemsPerRow() {
	gridRenderer?.style.setProperty('--ytd-rich-grid-items-per-row', '1');
}

// const contents = document.getElementById('contents');
// console.log(contents);

//--ytd-rich-grid-items-per-row
