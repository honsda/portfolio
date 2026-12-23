<script>
  import { ArrowUpRightIcon } from '@indaco/svelte-iconoir/arrow-up-right';
  export let num = "01";
  export let title = "";
  export let desc = "";
  export let tags = [];
  export let link = "";
  export let thumb = "";
  export let featured = false;
</script>

<a 
  href={link} 
  target="_blank" 
  rel="noopener noreferrer"
  class="group relative flex flex-col h-full bg-ink-black border border-white/5 transition-colors duration-500 hover:bg-ink-surface fade-up"
>
  <!-- Animated Top Border -->
  <div 
    class="absolute top-0 left-0 right-0 h-[1.5px] bg-indigo transition-transform duration-500 origin-left z-10"
    class:scale-x-100={featured}
    class:scale-x-0={!featured}
    class:group-hover:scale-x-100={!featured}
  ></div>

  {#if thumb}
    <div class="relative aspect-[16/9] w-full overflow-hidden border-b border-white/5 bg-ink-surface">
      <img
        src={thumb}
        alt={`${title} preview`}
        loading="lazy"
        class="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </div>
  {:else}
    <div class="relative aspect-[16/9] w-full overflow-hidden border-b border-white/5 bg-ink-surface flex items-center justify-center">
      <div
        class="absolute inset-0 opacity-30"
        style="background-image: radial-gradient(rgba(232,228,220,0.2) 1px, transparent 1px); background-size: 16px 16px;"
      ></div>
      <span class="relative font-display text-4xl font-bold text-white/10">{num}</span>
    </div>
  {/if}

  <div class="flex flex-1 flex-col justify-between gap-10 p-8">
    <div>
      <span class="font-mono text-[8.5px] text-paper-ghost uppercase tracking-[0.2em] mb-4 block">
        {num} — {featured ? 'Featured project' : 'Project'}
      </span>
      <h3 class="font-display text-xl font-bold text-paper-mid mb-3 transition-colors duration-300 group-hover:text-paper">
        {title}
      </h3>
      <p class="font-mono text-[9px] text-[#aaaaaa] leading-[1.8] line-clamp-3">
        {desc}
      </p>
    </div>

    <div class="flex flex-col gap-6">
      <div class="flex flex-wrap gap-x-4 gap-y-2">
        {#each tags as tag}
          <span class="font-mono text-[8.5px] uppercase tracking-[0.18em] text-indigo">
            {tag}
          </span>
        {/each}
      </div>

      <div class="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.15em] text-paper-mid">
        View Project
        <div class="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <ArrowUpRightIcon size="12" />
        </div>
      </div>
    </div>
  </div>
</a>

<style>
  .scale-x-100 { transform: scaleX(1); }
  .scale-x-0 { transform: scaleX(0); }
</style>
