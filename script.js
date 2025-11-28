let fullscreenEnabled = false;
let musicEnabled = false;
let setupCompleted = false;
let letterEventsBound = false;
let cakeRevealed = false;

function checkOrientation() {
  const isPortrait = window.matchMedia("(orientation: portrait)").matches;
  const isPortraitDimensions = window.innerHeight > window.innerWidth;

  if (isPortrait && isPortraitDimensions) {
    document.getElementById('orientation-message').style.display = 'flex';
    document.getElementById('setup-screen').style.display = 'none';
    document.getElementById('wrapper').style.display = 'none';
  } else {
    document.getElementById('orientation-message').style.display = 'none';

    if (!setupCompleted) {
      document.getElementById('setup-screen').style.display = 'flex';
      document.getElementById('wrapper').style.display = 'none';
    } else {
      document.getElementById('setup-screen').style.display = 'none';
      document.getElementById('wrapper').style.display = 'block';
      document.getElementById('settings-controls').style.display = 'flex';
    }
  }
}

function updateStartButton() {
  const startButton = document.getElementById('start-experience');
  const errorMessage = document.getElementById('setup-error');
  if (!startButton || !errorMessage) return;

  const requirementsMet = fullscreenEnabled && musicEnabled;

  if (!requirementsMet) {
    if (!fullscreenEnabled && !musicEnabled) {
      errorMessage.innerHTML = errorMessage.getAttribute('data-html-both');
    } else if (!fullscreenEnabled) {
      errorMessage.innerHTML = errorMessage.getAttribute('data-html-fullscreen');
    } else {
      errorMessage.innerHTML = errorMessage.getAttribute('data-html-music');
    }
  }

  startButton.disabled = !requirementsMet;
  errorMessage.style.display = requirementsMet ? 'none' : 'flex';
}

window.addEventListener('load', checkOrientation);
window.addEventListener('resize', checkOrientation);
window.addEventListener('orientationchange', checkOrientation);

document.getElementById('fullscreen-btn').addEventListener('click', function () {
  toggleFullscreen();
});

document.getElementById('music-btn').addEventListener('click', function () {
  toggleMusic();
});

document.getElementById('start-experience').addEventListener('click', function () {
  if (this.disabled) {
    updateStartButton();
    return;
  }

  setupCompleted = true;
  document.getElementById('setup-screen').style.display = 'none';
  document.getElementById('wrapper').style.display = 'block';
  document.getElementById('settings-controls').style.display = 'flex';

  startAnimations();

  if (musicEnabled) {
    const music = document.getElementById('birthday-music');
    if (music) {
      music.volume = MUSIC_CONFIG.defaultVolume;
      music.play().catch(e => console.log("Music play failed", e));
    }
  }
});

document.getElementById('fullscreen-control').addEventListener('click', function () {
  toggleFullscreen();
});

document.getElementById('music-volume-control').addEventListener('click', function () {
  toggleVolume();
});

function toggleFullscreen() {
  const element = document.documentElement;
  const fullscreenControl = document.getElementById('fullscreen-control');
  const fullscreenBtn = document.getElementById('fullscreen-btn');

  if (!document.fullscreenElement) {
    let requestMethod = element.requestFullscreen || element.mozRequestFullScreen || element.webkitRequestFullscreen || element.msRequestFullscreen;

    if (requestMethod) {
      requestMethod.call(element).catch(err => {
        console.log("Fullscreen request failed", err);
        fullscreenEnabled = true;
        updateStartButton();
      });
    } else {
      fullscreenEnabled = true;
      if (fullscreenBtn) {
        fullscreenBtn.innerHTML = fullscreenBtn.getAttribute('data-html-unsupported');
        fullscreenBtn.style.backgroundColor = '#888';
        fullscreenBtn.disabled = true;
      }
      updateStartButton();
    }
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.mozCancelFullScreen) {
      document.mozCancelFullScreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
  }

  setTimeout(updateStartButton, 0);
}

function toggleMusic() {
  const musicBtn = document.getElementById('music-btn');

  if (!musicEnabled) {
    musicEnabled = true;
    if (musicBtn) {
      musicBtn.innerHTML = musicBtn.getAttribute('data-html-enabled');
      musicBtn.style.backgroundColor = '#4CAF50';
    }
    updateStartButton();
  } else {
    musicEnabled = false;
    if (musicBtn) {
      musicBtn.innerHTML = musicBtn.getAttribute('data-html-enable');
      musicBtn.style.backgroundColor = '';
    }
    updateStartButton();
  }
}

function toggleVolume() {
  const music = document.getElementById('birthday-music');
  const volumeControl = document.getElementById('music-volume-control');
  const icon = volumeControl.querySelector('i');

  if (music.muted) {
    music.muted = false;
    volumeControl.classList.remove('active');
    icon.className = 'fas fa-volume-up';
  } else {
    music.muted = true;
    volumeControl.classList.add('active');
    icon.className = 'fas fa-volume-mute';
  }
}

document.addEventListener('fullscreenchange', handleFullscreenChange);
document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
document.addEventListener('mozfullscreenchange', handleFullscreenChange);
document.addEventListener('MSFullscreenChange', handleFullscreenChange);

function handleFullscreenChange() {
  const fullscreenControl = document.getElementById('fullscreen-control');
  const fullscreenBtn = document.getElementById('fullscreen-btn');

  if (!document.fullscreenElement) {
    fullscreenControl.classList.remove('active');
    if (fullscreenBtn) {
      fullscreenBtn.innerHTML = fullscreenBtn.getAttribute('data-html-enable');
      fullscreenBtn.style.backgroundColor = '';
    }
    fullscreenEnabled = false;
  } else {
    fullscreenControl.classList.add('active');
    if (fullscreenBtn) {
      fullscreenBtn.innerHTML = fullscreenBtn.getAttribute('data-html-enabled');
      fullscreenBtn.style.backgroundColor = '#4CAF50';
    }
    fullscreenEnabled = true;
  }

  updateStartButton();
}

function startAnimations() {
  cakeRevealed = false;
  const cakeContainer = document.querySelector('.cake-container');
  if (cakeContainer) {
    cakeContainer.classList.remove('cake-visible');
  }
  const candle = document.querySelector('.cake-candle');
  if (candle) {
    candle.classList.remove('candle-drop');
  }
  const glow = document.querySelector('.image-glow');
  if (glow) {
    glow.classList.remove('glow-visible');
  }
  let date__of__birth = document.querySelector(".date__of__birth span");
  let text__letter = document.querySelector(".text__letter p");
  let title__letter = document.querySelector(".title__letter");

  let datetxt = date__of__birth.getAttribute("data-text");
  let datatxtletter = text__letter.getAttribute("data-text");
  let titleLetter = title__letter.getAttribute("data-text");

  let charArrDate = datetxt.split('');
  let charArrDateLetter = datatxtletter.split('');
  let charArrTitle = titleLetter.split('');
  let currentIndex = 0;
  let currentIndexLetter = 0;
  let currentIndexTitle = 0;

  let timeDatetxt;

  setTimeout(function () {
    timeDatetxt = setInterval(function () {
      if (currentIndex < charArrDate.length) {
        date__of__birth.textContent += charArrDate[currentIndex];
        currentIndex++;
      } else {
        let i = document.createElement("i");
        i.className = "fa-solid fa-star";
        document.querySelector(".date__of__birth").prepend(i);
        document.querySelector(".date__of__birth").appendChild(i.cloneNode(true));
        clearInterval(timeDatetxt);
      }
    }, 50)
  }, 2000);

  setTimeout(function () {
    triggerCakeReveal();
  }, 6000);

  setTimeout(function () {
    addRomanticDecorations();
  }, 100);

  let intervalContent;
  let intervalTitle;

  if (!letterEventsBound) {
    $("#btn__letter").on("click", function () {
      $(".box__letter").slideDown();
      setTimeout(function () {
        $(".letter__border").slideDown();
      }, 1000);
      setTimeout(function () {
        intervalTitle = setInterval(function () {
          if (currentIndexTitle < charArrTitle.length) {
            document.querySelector(".title__letter").textContent += charArrTitle[currentIndexTitle];
            let i = document.createElement("i");
            i.className = "fa-solid fa-heart";
            document.querySelector(".title__letter").appendChild(i);
            currentIndexTitle++;
          } else {
            clearInterval(intervalTitle);
          }
        }, 100);
      }, 2000);
      setTimeout(function () {
        document.querySelector("#heart__letter").classList.add("animationOp");
        document.querySelector("#mewmew").classList.add("animationOp");
      }, 2800);
      setTimeout(function () {
        document.querySelectorAll(".heart").forEach((item) => {
          item.classList.add("animation");
        })
      }, 3500);
      setTimeout(function () {
        intervalContent = setInterval(function () {
          if (currentIndexLetter < charArrDateLetter.length) {
            text__letter.textContent += charArrDateLetter[currentIndexLetter];
            currentIndexLetter++;
          } else {
            clearInterval(intervalContent);
          }
        }, 30);
      }, 4000);
    });

    $(".close").on("click", function () {
      clearInterval(intervalContent);
      document.querySelector(".title__letter").textContent = "";
      text__letter.textContent = "";
      currentIndexLetter = 0;
      currentIndexTitle = 0;
      document.querySelector("#heart__letter").classList.remove("animationOp");
      document.querySelector("#mewmew").classList.remove("animationOp");
      document.querySelectorAll(".heart").forEach((item) => {
        item.classList.remove("animation");
      });
      $(".box__letter").slideUp();
      $(".letter__border").slideUp();
    });

    letterEventsBound = true;
  }
}

updateStartButton();

// Configuration for Music
const MUSIC_CONFIG = {
  defaultVolume: 0.1
}

// Configuration for background elements (Stars and Flowers)
const BACKGROUND_CONFIG = {
  stars: {
    symbol: '✦',
    count: 35,
    className: 'star',
    margins: { top: 5, bottom: 10, left: 5, right: 5 },
    scale: { min: 0.6, max: 1.4 }, // 0.6 + 0.8 = 1.4
    opacity: { min: 0.3, max: 0.9 }, // 0.3 + 0.6 = 0.9
    animation: {
      name: 'gentleFloat',
      duration: { min: 8, max: 18 } // 8 + 10 = 18
    }
  },
  flowers: {
    symbol: '✿',
    count: 25,
    className: 'flower',
    margins: { top: 5, bottom: 10, left: 5, right: 5 },
    scale: { min: 0.6, max: 1.4 },
    opacity: { min: 0.3, max: 0.9 },
    animation: {
      name: 'gentleSway',
      duration: { min: 12, max: 27 } // 12 + 15 = 27
    }
  }
};

function addRomanticDecorations() {
  const wrapper = document.getElementById('wrapper');

  document.querySelectorAll('.star, .flower').forEach(el => el.remove());

  // Use the configuration to create decorations
  createBalancedDistribution(wrapper, BACKGROUND_CONFIG.stars);
  createBalancedDistribution(wrapper, BACKGROUND_CONFIG.flowers);
}

function createBalancedDistribution(container, config) {
  const positions = [];
  const { margins, count, symbol, className } = config;

  const mTop = margins?.top ?? 12;
  const mBottom = margins?.bottom ?? 12;
  const mLeft = margins?.left ?? 12;
  const mRight = margins?.right ?? 12;

  const numCandidates = 15;

  for (let i = 0; i < count; i++) {
    let bestCandidate = null;
    let maxDistance = -1;

    for (let j = 0; j < numCandidates; j++) {
      const x = mLeft + Math.random() * (100 - mLeft - mRight);
      const y = mTop + Math.random() * (100 - mTop - mBottom);

      let minDistance = Number.MAX_VALUE;

      if (positions.length === 0) {
        minDistance = Number.MAX_VALUE;
      } else {
        for (const pos of positions) {
          const d = Math.sqrt(Math.pow(x - pos.x, 2) + Math.pow(y - pos.y, 2));
          if (d < minDistance) minDistance = d;
        }
      }

      if (minDistance > maxDistance) {
        maxDistance = minDistance;
        bestCandidate = { x, y };
      }
    }

    if (bestCandidate) {
      positions.push(bestCandidate);
      createDecorElement(container, bestCandidate.x, bestCandidate.y, config, i);
    }
  }
}

function createDecorElement(container, x, y, config, index) {
  const element = document.createElement('div');
  element.className = config.className;

  element.innerHTML = config.symbol;

  element.style.top = `${y}%`;
  element.style.left = `${x}%`;

  const scaleRange = config.scale.max - config.scale.min;
  const randomScale = config.scale.min + Math.random() * scaleRange;
  element.style.setProperty('--scale', randomScale);
  element.style.transform = `scale(${randomScale})`;

  const randomRotation = Math.random() * 360;
  element.style.transform += ` rotate(${randomRotation}deg)`;

  const opacityRange = config.opacity.max - config.opacity.min;
  const randomOpacity = config.opacity.min + Math.random() * opacityRange;
  element.style.opacity = randomOpacity;

  const randomDelay = 0.5 + Math.random() * 1.5;
  element.style.setProperty('--decorations-delay', `${randomDelay}s`);

  if (config.animation) {
    const durationRange = config.animation.duration.max - config.animation.duration.min;
    const randomDuration = config.animation.duration.min + Math.random() * durationRange;
    element.style.animation += `, ${config.animation.name} ${randomDuration}s infinite ease-in-out`;
  }

  container.appendChild(element);
}

document.addEventListener('click', function (e) {
  createFloatingHeart(e.clientX, e.clientY);
});

function createFloatingHeart(x, y) {
  const heart = document.createElement('div');
  heart.className = 'floating-heart';
  heart.innerHTML = '💗';
  heart.style.left = (x - 10) + 'px';
  heart.style.top = (y - 10) + 'px';
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 2000);
}

function triggerCakeReveal() {
  if (cakeRevealed) return;
  const cakeContainer = document.querySelector('.cake-container');
  if (!cakeContainer) return;

  cakeRevealed = true;

  const glow = document.querySelector('.image-glow');
  if (glow) {
    setTimeout(() => {
      glow.classList.add('glow-visible');
      setTimeout(() => {
        glow.classList.add('glow-pulsing');
      }, 1500);
    }, 1500);
  }

  cakeContainer.style.display = 'none';
  cakeContainer.style.opacity = '0';
  cakeContainer.classList.remove('cake-visible');

  const candlesAnimation = document.getElementById('candles-animation');

  let isAnimating = false;

  if (candlesAnimation) {
    candlesAnimation.style.display = 'block';
    candlesAnimation.style.opacity = '0';

    setTimeout(() => {
      candlesAnimation.style.transition = 'opacity 2s ease-in-out';
      candlesAnimation.style.opacity = '1';
    }, 50);

    candlesAnimation.onclick = function () {
      if (isAnimating) return;
      isAnimating = true;

      candlesAnimation.style.transition = 'opacity 1.5s ease-in-out';
      candlesAnimation.style.opacity = '0';

      setTimeout(() => {
        candlesAnimation.style.display = 'none';

        if (cakeContainer) {
          const cakeSvg = cakeContainer.querySelector('#cake');
          if (cakeSvg) {
            const newSvg = cakeSvg.cloneNode(true);
            cakeSvg.replaceWith(newSvg);
          }

          cakeContainer.style.display = 'block';
          void cakeContainer.offsetWidth;

          cakeContainer.style.opacity = '1';
          cakeContainer.classList.add('cake-visible');

          const candle = document.querySelector('.cake-candle');
          if (candle) {
            candle.classList.remove('candle-drop');
            candle.style.display = 'block';
            candle.style.opacity = '0';

            void candle.offsetWidth;

            setTimeout(() => {
              candle.style.transition = 'opacity 0.5s ease-in-out';
              candle.style.opacity = '1';
              candle.classList.add('candle-drop');
              isAnimating = false;
            }, 7000);
          } else {
            isAnimating = false;
          }
        } else {
          isAnimating = false;
        }
      }, 1500);
    };
  }

  if (cakeContainer) {
    cakeContainer.style.cursor = 'pointer';
    cakeContainer.onclick = function () {
      if (isAnimating) return;
      isAnimating = true;

      cakeContainer.style.transition = 'opacity 1.5s ease-in-out';
      cakeContainer.style.opacity = '0';
      cakeContainer.classList.remove('cake-visible');

      const candle = document.querySelector('.cake-candle');
      if (candle) {
        candle.style.transition = 'opacity 0.5s ease-in-out';
        candle.style.opacity = '0';
      }

      setTimeout(() => {
        cakeContainer.style.display = 'none';
        if (candle) candle.style.display = 'none';

        if (candlesAnimation) {
          candlesAnimation.style.display = 'block';
          void candlesAnimation.offsetWidth;
          candlesAnimation.style.transition = 'opacity 1.5s ease-in-out';
          candlesAnimation.style.opacity = '1';

          setTimeout(() => {
            isAnimating = false;
          }, 1500);
        } else {
          isAnimating = false;
        }
      }, 1500);
    };
  }
}

$(document).ready(function () {
  let titleClickCount = 0;
  const secretCode = "1234";
  let currentInput = "";

  $('.title h1').click(function () {
    titleClickCount++;
    if (titleClickCount === 5) {
      openModal();
      titleClickCount = 0;
    }
  });

  function openModal() {
    const modal = $('#secret-modal');
    modal.css('display', 'flex');
    void modal[0].offsetWidth;
    modal.addClass('show');

    fadeOutMusic();
    resetInput();
  }

  function closeModal() {
    const modal = $('#secret-modal');
    modal.removeClass('show');

    setTimeout(() => {
      modal.hide();
      resetInput();
      $('#secret-login').show();
      $('#secret-message').hide();
    }, 300);

    fadeInMusic();
  }

  $('.close-modal').click(closeModal);
  $(window).click(function (event) {
    if (event.target.id === 'secret-modal') {
      closeModal();
    }
  });

  $('.key-btn').click(function () {
    const key = $(this).data('key');
    const action = $(this).attr('id');

    if (key !== undefined) {
      handleInput(key.toString());
    } else if (action === 'key-clear') {
      resetInput();
    } else if (action === 'key-backspace') {
      currentInput = currentInput.slice(0, -1);
      updateDisplay();
    }
  });

  $(document).keydown(function (e) {
    if (!$('#secret-modal').hasClass('show')) return;

    if (e.key >= '0' && e.key <= '9') {
      handleInput(e.key);
    } else if (e.key === 'Backspace') {
      currentInput = currentInput.slice(0, -1);
      updateDisplay();
    } else if (e.key === 'Escape') {
      closeModal();
    }
  });

  function handleInput(char) {
    if (currentInput.length < 4) {
      currentInput += char;
      updateDisplay();

      if (currentInput.length === 4) {
        setTimeout(checkCode, 300);
      }
    }
  }

  function updateDisplay() {
    const slots = $('.code-slot');
    slots.removeClass('filled error success');
    slots.text('');

    for (let i = 0; i < 4; i++) {
      if (i < currentInput.length) {
        slots.eq(i).text(currentInput[i]);
        slots.eq(i).addClass('filled');
      }
    }
  }

  function resetInput() {
    currentInput = "";
    updateDisplay();
  }

  function checkCode() {
    if (currentInput === secretCode) {
      $('.code-slot').addClass('success');

      setTimeout(() => {
        $('#secret-login').fadeOut(300, function () {
          $('#secret-message').fadeIn();
        });
      }, 500);

    } else {
      $('.code-slot').addClass('error');

      setTimeout(() => {
        $('.code-slot').removeClass('error');
        resetInput();
      }, 600);
    }
  }

  window.resetSecretModal = function () {
    resetInput();
    $('#secret-login').show();
    $('#secret-message').hide();
  }

  let fadeInterval;
  const music = document.getElementById('birthday-music');
  const heartbeatMusic = document.getElementById('heartbeat-music');

  const FADE_STEP_DURATION = 50;
  const FADE_VOLUME_STEP = 0.02;

  function fadeOutMusic() {
    if (!music || music.paused) return;
    clearInterval(fadeInterval);
    let volume = music.volume;

    fadeInterval = setInterval(() => {
      if (volume > FADE_VOLUME_STEP) {
        volume -= FADE_VOLUME_STEP;
        music.volume = Math.max(0, volume);
      } else {
        music.volume = 0;
        music.pause();
        clearInterval(fadeInterval);

        if (heartbeatMusic) {
          heartbeatMusic.volume = 1;
          heartbeatMusic.currentTime = 0;
          heartbeatMusic.play().catch(e => console.log("Heartbeat play failed", e));
        }
      }
    }, FADE_STEP_DURATION);
  }

  function fadeInMusic() {
    if (!music) return;

    if (heartbeatMusic) {
      heartbeatMusic.pause();
      heartbeatMusic.currentTime = 0;
    }

    if (music.paused) {
      music.volume = 0;
      music.play().catch(e => console.log("Music play failed", e));
    }

    clearInterval(fadeInterval);
    let volume = music.volume;

    fadeInterval = setInterval(() => {
      if (volume < (MUSIC_CONFIG.defaultVolume - FADE_VOLUME_STEP)) {
        volume += FADE_VOLUME_STEP;
        music.volume = Math.min(MUSIC_CONFIG.defaultVolume, volume);
      } else {
        music.volume = MUSIC_CONFIG.defaultVolume;
        clearInterval(fadeInterval);
      }
    }, FADE_STEP_DURATION);
  }
});