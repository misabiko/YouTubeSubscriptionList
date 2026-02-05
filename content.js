let gridRenderer = null;

const content = document.getElementById('content');
const observer = new MutationObserver(() => {
	gridRenderer = document.querySelector('#primary > ytd-rich-grid-renderer:first-child');

	if (gridRenderer) {
		const interval = setInterval(() => {
			const itemsPerRow = gridRenderer.style.getPropertyValue('--ytd-rich-grid-items-per-row');
			console.debug('itemsPerRow', itemsPerRow);
			if (itemsPerRow === '1')
				clearInterval(interval);
			else {
				updateItemsPerRow();
				window.addEventListener('resize', () => updateItemsPerRow());
			}
		}, 1000);
		observer.disconnect();
	}
});
observer.observe(content, { childList: true, subtree: true });

function updateItemsPerRow() {
	gridRenderer?.style.setProperty('--ytd-rich-grid-items-per-row', '1');
}