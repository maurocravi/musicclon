<script>
  import { onMount } from "svelte";
  import { songs as allSongs, playlists } from "../lib/data.ts";
  import Play from "./icons/Play.svelte";
  import Pause from "./icons/Pause.svelte";
  import Next from "./icons/Next.svelte";
  import Previous from "./icons/Previous.svelte";
  import Volume from "./icons/Volume.svelte";
  import Mute from "./icons/Mute.svelte";

  let audio;
  let isPlaying = false;
  let currentTime = 0;
  let duration = 0;
  let volume = 1;
  let previousVolume = 1;
  let isMuted = false;
  let currentSong = null;
  let currentPlaylist = null;
  let songInfo = {
    song: null,
    playlist: null
  }

  function handleClick(event) {
    const songItem = event.target.closest('.song-item');
    if (songItem) {
      const songId = songItem.getAttribute('data-song-id');
      const albumId = songItem.getAttribute('data-album-id');
      
      const playlist = playlists.find(p => p.albumId == albumId);
      const song = allSongs.find(s => s.id == songId && s.albumId == albumId);
      
      if (song && playlist) {
        currentPlaylist = allSongs.filter(s => s.albumId == albumId)
        const songIndex = currentPlaylist.findIndex(s => s.id == songId);
        const songUrl = `/music/${playlist.albumId}/${String(songIndex + 1).padStart(2, '0')}.mp3`;
        
        currentSong = song;
        songInfo.song = song
        songInfo.playlist = playlist

        audio.src = songUrl;
        audio.play();
      }
    }
  }

  onMount(() => {
    audio = new Audio();
    
    audio.addEventListener('timeupdate', () => {
      currentTime = audio.currentTime;
      if (audio.duration) {
        duration = audio.duration;
      }
    });

    audio.addEventListener('play', () => {
      isPlaying = true;
    });

    audio.addEventListener('pause', () => {
      isPlaying = false;
    });

    audio.addEventListener('ended', () => {
      handleNext()
    });

    document.addEventListener('click', handleClick);

    // onDestroy logic is returned from onMount
    return () => {
      document.removeEventListener('click', handleClick);
    }
  });

  function togglePlay() {
    if(!currentSong) return
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
  }

  function handleSeek(event) {
    const { value } = event.target;
    audio.currentTime = value;
    currentTime = value;
  }

  function handleVolumeChange(event) {
    const { value } = event.target;
    audio.volume = value;
    volume = value;
    if (volume > 0) {
      isMuted = false;
    }
  }

  function toggleMute() {
    isMuted = !isMuted;
    if (isMuted) {
      previousVolume = volume;
      volume = 0;
    } else {
      volume = previousVolume;
    }
    audio.volume = volume;
  }

  function handleNext() {
    if (!currentSong || !currentPlaylist) return;
    const currentIndex = currentPlaylist.findIndex(s => s.id === currentSong.id);
    const nextIndex = (currentIndex + 1) % currentPlaylist.length;
    const nextSong = currentPlaylist[nextIndex];
    
    const songUrl = `/music/${songInfo.playlist.albumId}/${String(nextIndex + 1).padStart(2, '0')}.mp3`;
    currentSong = nextSong
    audio.src = songUrl
    audio.play()
  }

  function handlePrevious() {
    if (!currentSong || !currentPlaylist) return;
    const currentIndex = currentPlaylist.findIndex(s => s.id === currentSong.id);
    const prevIndex = (currentIndex - 1 + currentPlaylist.length) % currentPlaylist.length;
    const prevSong = currentPlaylist[prevIndex];

    const songUrl = `/music/${songInfo.playlist.albumId}/${String(prevIndex + 1).padStart(2, '0')}.mp3`;
    currentSong = prevSong
    audio.src = songUrl
    audio.play()
  }

  function formatTime(time) {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

</script>

<div class="grid grid-cols-3 w-full">
    <div class="flex items-center gap-4">
      {#if currentSong}
        <img src={currentSong.image} alt={currentSong.title} class="w-12 h-12 rounded-xl" />
        <div>
          <p class="text-white text-sm">{currentSong.title}</p>
          <p class="text-gray-400 text-xs">{currentSong.artists.join(', ')}</p>
        </div>
      {/if}
    </div>
    <div class="flex flex-col justify-center items-center gap-2">
      <div class="flex items-center gap-3">
        <button on:click={handlePrevious} class="text-white">
          <Previous />
        </button>
        <button on:click={togglePlay} class=" rounded-full p-2 text-black">
          {#if isPlaying}
            <Pause />
          {:else}
            <Play />
          {/if}
        </button>
        <button on:click={handleNext} class="text-white">
          <Next />
        </button>
      </div>
      <div class="flex items-center gap-2 text-xs text-gray-400 w-full">
        <span class="w-10 text-right">{formatTime(currentTime)}</span>
        <input 
          type="range" 
          min="0" 
          max={duration} 
          bind:value={currentTime} 
          on:input={handleSeek} 
          class="progress-bar appearance-none w-full h-2 rounded-full cursor-pointer bg-gray-700" 
        />
        <span class="w-10 text-left">{formatTime(duration)}</span>
      </div>
    </div>
    <div class="flex items-center justify-end gap-2 text-white">
      <button on:click={toggleMute}>
        {#if isMuted || volume === 0}
          <Mute />
        {:else}
          <Volume />
        {/if}
      </button>
      <input 
        type="range" 
        min="0" 
        max="1" 
        step="0.01" 
        bind:value={volume} 
        on:input={handleVolumeChange} 
        class="volume-bar appearance-none w-24 h-2 rounded-full cursor-pointer bg-gray-700" 
      />
    </div>
</div>

<style>
  .progress-bar::-webkit-slider-thumb {
    appearance: none;
    width: 1rem;
    height: 1rem;
    background-color: white;
    border-radius: 9999px;
  }
  .progress-bar::-moz-range-thumb {
    width: 1rem;
    height: 1rem;
    background-color: white;
    border-radius: 9999px;
    border: none;
  }
  .volume-bar::-webkit-slider-thumb {
    appearance: none;
    width: 1rem;
    height: 1rem;
    background-color: white;
    border-radius: 9999px;
  }
  .volume-bar::-moz-range-thumb {
    width: 1rem;
    height: 1rem;
    background-color: white;
    border-radius: 9999px;
    border: none;
  }
</style>
