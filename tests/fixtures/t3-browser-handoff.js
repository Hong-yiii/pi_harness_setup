// Run once with preview_evaluate in a new, blank, incognito T3 server tab.
(() => {
	if (location.href !== 'about:blank' || window !== top || document.body.hasChildNodes() || document.head.hasChildNodes()) {
		throw new Error('Use a fresh blank tab.');
	}
	const marker = crypto.getRandomValues(new Uint32Array(1))[0].toString(16).padStart(8, '0');
	document.title = 'Browser handoff · ' + marker;
	document.body.innerHTML = `<style>
		body { margin: 0; background: #f1f5f3; color: #153e38; font: 17px/1.55 system-ui, sans-serif; }
		main { max-width: 30rem; margin: 8vh auto; padding: 1.5rem; }
		small { font: 14px monospace; } h1 { margin: 1rem 0; font-size: 1.8rem; line-height: 1.2; }
		button { padding: .8rem 1.2rem; background: #075e51; color: white; border: 0; border-radius: .55rem; font: inherit; cursor: pointer; }
		button:focus-visible { outline: 3px solid #a24606; outline-offset: 4px; }
	</style><main><small>TEST TAB · ${marker}</small><h1>Try browser handoff</h1>
	<p>No sign-in or personal information needed.</p>
	<p role="status">In T3’s browser toolbar, choose <b>Take control</b>. When it says <b>You have control</b>, click below.</p>
	<button type="button">Mark my turn complete</button></main>`;
	const status = document.querySelector('[role=status]');
	const button = document.querySelector('button');
	button.onclick = () => {
		status.textContent = 'Click received. Choose Release control in T3, then reply “released” in this thread. Leave the next click to the agent.';
		button.textContent = 'Confirm agent input';
		button.onclick = () => {
			status.textContent = 'Second click received. Compare the tab marker and T3 control state before declaring success.';
			button.remove();
		};
	};
	return marker;
})()
