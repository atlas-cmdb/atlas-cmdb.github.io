<svelte:head>
	<title>Atlas CMDB</title>
	<meta
		name="description"
		content="Atlas, an open configuration management database with an extension store."
	/>
</svelte:head>

<header>
	<picture>
		<source srcset="/atlas-mark-dark.svg" media="(prefers-color-scheme: dark)" />
		<img src="/atlas-mark-light.svg" alt="" />
	</picture>
	<h1>Atlas CMDB</h1>
</header>

<p>Atlas is a configuration management database with an extension store. This site is coming soon.</p>

<ul>
	<li>
		<a href="https://registry.atlas-cmdb.com/">Extension registry</a>: the signed index of official
		extensions
	</li>
	<li>
		<a href="https://registry.atlas-cmdb.com/device-templates/">Device library</a>: open hardware
		templates for racks, devices and modules
	</li>
	<li>
		<a href="https://github.com/atlas-cmdb">GitHub</a>: the SDK, extensions, agent and device templates
	</li>
</ul>

<style>
	header {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}
	img {
		width: 2.5rem;
		height: 2.5rem;
	}
	li {
		margin: 0.5rem 0;
	}
</style>
