const CLIENT_ID = "kimne78kx3ncx6brgo4mv6wki5h1ko";

const spinner = `<div class="spinner-border" role="status"><span class="visually-hidden">Loading...</span></div>`;

let channelBadges = { subscriber: [], bits: [] };
let globalBadges = {};
let customBadges = [];


async function getGlobalBTTVEmotes(largeEmotes = false) {
  let emotes = [];
  let zerowidth = ["SoSnowy", "IceCold", "SantaHat", "TopHat", "ReinDeer", "CandyCane", "cvMask", "cvHazmat"];
  try {
    let response1 = await fetch(`https://api.betterttv.net/3/cached/emotes/global`);
    let globalBTTV = await response1.json();
    for (let i = 0, j = globalBTTV.length; i < j; i++) {
      emotes.push({ name: globalBTTV[i].code, url: `https://cdn.betterttv.net/emote/${globalBTTV[i].id}/${largeEmotes ? "3x" : "1x"}`, zerowidth: zerowidth.includes(globalBTTV[i].code) });
    }
    return emotes;
  } catch (error) {
    console.log("getGlobalBTTVEmotes error", error);
    return [];
  }
} //getGlobalBTTVEmotes

async function getGlobalFFZEmotes(largeEmotes = false) {
  let emotes = [];
  try {
    let response2 = await fetch(`https://api.frankerfacez.com/v1/set/global`);
    let globalFFZ = await response2.json();
    for (let index = 0; index < globalFFZ.default_sets.length; index++) {
      let set = globalFFZ.default_sets[index];
      for (let i = 0, j = globalFFZ.sets[set].emoticons.length; i < j; i++) {
        let emote = globalFFZ.sets[set].emoticons[i];
        let url = emote.urls[largeEmotes ? "4" : "1"];
        if (emote.animated) {
          url = emote.animated[largeEmotes ? "4" : "1"];
        }
        emotes.push({ name: emote.name, url: url, zerowidth: false });
      }
    }
    return emotes;
  } catch (error) {
    console.log("getGlobalFFZEmotes error", error);
    return [];
  }
} //getGlobalFFZEmotes

async function getGlobal7TVEmotes(largeEmotes = false) {
  let emotes = [];
  try {
    let response3 = await fetch(`https://7tv.io/v3/emote-sets/global`);
    let global7TV = await response3.json();
    for (let i = 0, j = global7TV.emotes.length; i < j; i++) {
      let files = global7TV.emotes[i].data.host.files.filter((e) => e.format == "AVIF");
      emotes.push({
        name: global7TV.emotes[i].name,
        url: `${global7TV.emotes[i].data.host.url}/${files[largeEmotes ? 3 : 0].name}`,
        zerowidth: global7TV.emotes[i].flags == 1,
      });
    }
    return emotes;
  } catch (error) {
    console.log("getGlobal7TVEmotes error", error);
    return [];
  }
} //getGlobal7TVEmotes

async function getEmoji() {
  let emoji = [];
  try {
    let response5 = await fetch(`/games/emoji.json`);
    let json = await response5.json();
    for (let i = 0, j = json.length; i < j; i++) {
      if (!json[i].has_img_twitter) {
        continue;
      }
      let codepoints = json[i].unified.split("-").map((c) => parseInt(c, 16));
      emoji.push({ name: String.fromCodePoint(...codepoints), desc: json[i].name, url: "emoji" });
    }
    return emoji;
  } catch (error) {
    console.log("getEmoji error", error);
    return [];
  }
} //getEmoji

async function getChannelBTTVEmotes(userID, largeEmotes = false) {
  if (!userID) {
    return [];
  }
  let emotes = [];
  try {
    let response1 = await fetch(`https://api.betterttv.net/3/cached/users/twitch/${userID}`);
    if (response1.status !== 200) {
      return [];
    }
    let channelBTTV = await response1.json();
    if (channelBTTV?.message != "user not found") {
      for (let i = 0, j = channelBTTV.channelEmotes.length; i < j; i++) {
        emotes.push({ name: channelBTTV.channelEmotes[i].code, url: `https://cdn.betterttv.net/emote/${channelBTTV.channelEmotes[i].id}/${largeEmotes ? "3x" : "1x"}`, zerowidth: false });
      }
      for (let i = 0, j = channelBTTV.sharedEmotes.length; i < j; i++) {
        emotes.push({ name: channelBTTV.sharedEmotes[i].code, url: `https://cdn.betterttv.net/emote/${channelBTTV.sharedEmotes[i].id}/${largeEmotes ? "3x" : "1x"}`, zerowidth: false });
      }
      return emotes;
    } else {
      return [];
    }
  } catch (error) {
    console.log("getChannelBTTVEmotes error", error);
    return [];
  }
} //getChannelBTTVEmotes

async function getChannelFFZEmotes(userID, largeEmotes = false) {
  let emotes = [];
  try {
    let response2 = await fetch(`https://api.frankerfacez.com/v1/room/id/${userID}`);
    if (response2.status !== 200) {
      return [];
    }
    let channelFFZ = await response2.json();
    let setid = channelFFZ.room.set;
    let sets = channelFFZ.sets[setid];
    for (let i = 0, j = sets.emoticons.length; i < j; i++) {
      let url = sets.emoticons[i].urls[largeEmotes ? "4" : "1"];
      if (sets.emoticons[i].animated) {
        url = sets.emoticons[i].animated[largeEmotes ? "4" : "1"];
      }
      emotes.push({ name: sets.emoticons[i].name, url: url, zerowidth: false });
    }
    return emotes;
  } catch (error) {
    console.log("getChannelFFZEmotes error", error);
    return [];
  }
} //getChannelFFZEmotes

async function getChannel7TVEmotes(userID, largeEmotes = false) {
  if (!userID) {
    return [];
  }
  let emotes = [];
  try {
    let response3 = await fetch(`https://7tv.io/v3/users/twitch/${userID}`);
    if (response3.status !== 200) {
      return [];
    }
    let channel7TV = await response3.json();
    for (let i = 0, j = channel7TV.emote_set.emotes.length; i < j; i++) {
      let files = channel7TV.emote_set.emotes[i].data.host.files.filter((e) => e.format == "AVIF");
      emotes.push({
        name: channel7TV.emote_set.emotes[i].name,
        url: `${channel7TV.emote_set.emotes[i].data.host.url}/${files[largeEmotes ? 3 : 0].name}`,
        zerowidth: channel7TV.emote_set.emotes[i].flags == 1,
      });
    }
    return emotes;
  } catch (error) {
    console.log("getChannel7TVEmotes error", error);
    return [];
  }
} //getChannel7TVEmotes

function showToast(msg, type, timeout) {
  let id = Date.now();
  let toast = `<div id="${id}" class="toast align-items-center text-bg-${type} border-0" role="alert" data-bs-autohide="false" aria-live="assertive" aria-atomic="true">
      <div class="d-flex">
      <div class="toast-body" style="font-size:1.2em">${msg}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
      </div>`;
  elements.toastContainer.innerHTML += toast;
  let toastElList = [].slice.call(document.querySelectorAll(".toast"));
  let toastList = toastElList.map(function (toastEl) {
    return new bootstrap.Toast(toastEl, {
      animation: false,
      autohide: false,
    });
  });
  toastList[toastList.length - 1].show();
  //dismiss this way bcz built in dismiss wont work if there are multiple toasts FeelsDankMan
  setTimeout(function () {
    toastList[toastList.length - 1].hide();
    document.getElementById(id).remove();
  }, timeout);
} //showToast

function showConfetti(level) {
  let c, s, d;
  switch (parseInt(level, 10)) {
    case 1:
      c = 100;
      s = 1;
      d = 1000;
      break;
    case 2:
      c = 500;
      s = 2;
      d = 2000;
      break;
    case 3:
      c = 1000;
      s = 3;
      d = 3000;
      break;
    case 4:
      c = 10000;
      s = 5;
      d = 5000;
      break;
    default:
      return;
  }
  confetti.maxCount = c;
  confetti.speed = s;
  confetti.start(d);
} //showConfetti

function roundToTwo(num) {
  return +(Math.round(num + "e+2") + "e-2");
} //roundToTwo


function addBadges(badges, userid, firstmsg = null) {
  try {
    let badgesHTML = "";
    if (firstmsg) {
      badgesHTML += `<i class="material-icons notranslate" style="color:#f18805;" title="First-time chatter">warning_amber</i>`;
    }
    for (let index = 0; index < customBadges.length; index++) {
      if (customBadges[index].users.includes(userid) && customBadges[index].sites.includes("chat.vote")) {
        badgesHTML += `<img src="${customBadges[index].url}" class="chat-badge" title="${customBadges[index].name}"/>`;
      }
    }
    if (badges == "streamer") {
      badgesHTML += `<img src="https://chat.vote/pics/streamer.png" class="chat-badge" title="Broadcaster"/>`;
      return badgesHTML;
    }
    for (const badge in badges) {
      if (badge == "subscriber" && badges.subscriber && channelBadges.subscriber.length > 0) {
        let badge = channelBadges.subscriber.find((obj) => obj.id === badges.subscriber);
        badgesHTML += `<img src="${badge.url}" class="chat-badge" title="Subscriber"/>`;
      } else if (badge == "bits" && channelBadges.bits.length > 0) {
        let badge = channelBadges.bits.find((obj) => obj.id === badges.bits);
        badgesHTML += `<img src="${badge.url}" class="chat-badge" title="Bits"/>`;
      } else if (Object.keys(globalBadges).length > 0) {
        let version = globalBadges[badge].find((obj) => obj.id === badges[badge]);
        badgesHTML += `<img src="${version.image_url_4x}" class="chat-badge" title="${badge}"/>`;
      }
    }
    return badgesHTML;
  } catch (error) {
    console.log(error);
    return "";
  }
} //addBadges

function replaceEmotes(input, thirdPartyEmotes) {
  input = input.split(" ");
  if (thirdPartyEmotes.length != 0) {
    for (let i = 0, j = input.length; i < j; i++) {
      for (let index = 0, j = thirdPartyEmotes.length; index < j; index++) {
        if (input[i] == thirdPartyEmotes[index].name) {
          if (thirdPartyEmotes[index].zerowidth) {
            input[i] = `<img title="${thirdPartyEmotes[index].name}" alt="${thirdPartyEmotes[index].name}" src="${thirdPartyEmotes[index].url}" 
            style="margin-left:${i == 0 ? "0px" : "-24px"}" class="emote">`;
          } else {
            input[i] = `<img title="${thirdPartyEmotes[index].name}" alt="${thirdPartyEmotes[index].name}" src="${thirdPartyEmotes[index].url}" class="emote">`;
          }
        }
      }
    }
  }
  return input.join(" ");
} //replaceEmotes

function changeSiteLinkTarget(target) {
  let links = document.getElementsByClassName("site-link");
  for (let index = 0; index < links.length; index++) {
    links[index].setAttribute("target", target);
  }
} //changeSiteLinkTarget

function linkifyElementID(id, allowThumbnails) {
  linkifyElement(
    document.getElementById(id),
    {
      className: "linktooltip",
      attributes: {
        tabindex: "0",
        rel: "noopener noreferrer",
        target: "_blank",
        role: "button",
        "data-bs-toggle": "tooltip",
        "data-bs-placement": "top",
        "data-bs-container": "body",
        "data-bs-title": spinner,
      },
      formatHref: {
        mention: (href) => "https://twitch.tv" + href,
      },
    },
    document
  );

  const tooltipTriggerList = document.querySelectorAll("a.linktooltip");
  const tooltipList = [...tooltipTriggerList].map(function (tooltipTriggerEl) {
    if (tooltipTriggerEl.getAttribute("data-bs-title") == spinner) {
      tooltipTriggerEl.addEventListener("show.bs.tooltip", function () {
        getLinkInfo(tooltipTriggerEl, allowThumbnails);
      });
    }
    const elements = document.getElementsByClassName("tooltip show");
    while (elements.length > 0) {
      elements[0].parentNode.removeChild(elements[0]);
    }
    return new bootstrap.Tooltip(tooltipTriggerEl, {
      animation: false,
      html: true,
      delay: { show: 200, hide: 0 },
      trigger: "hover",
    });
  });
} //linkifyElementID

function enableTooltips() {
  const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  const tooltipList = [...tooltipTriggerList].map(
    (tooltipTriggerEl) =>
      new bootstrap.Tooltip(tooltipTriggerEl, {
        trigger: "hover",
      })
  );
} //enableTooltips

function enablePopovers() {
  const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');
  for (let index = 0; index < popoverTriggerList.length; index++) {
    if (popoverTriggerList[index].classList.contains("html-popover")) {
      const popover = new bootstrap.Popover(popoverTriggerList[index], { trigger: "focus", html: true, sanitize: false });
    } else {
      const popover = new bootstrap.Popover(popoverTriggerList[index]);
    }
  }
} //enablePopovers

function uuidv4() {
  return ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, (c) => (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16));
} //uuidv4

function ISO8601ToSeconds(iso8601Duration) {
  let matches = iso8601Duration.match(/(-)?P(?:([.,\d]+)Y)?(?:([.,\d]+)M)?(?:([.,\d]+)W)?(?:([.,\d]+)D)?(?:T(?:([.,\d]+)H)?(?:([.,\d]+)M)?(?:([.,\d]+)S)?)?/);
  let values = {
    sign: matches[1] === undefined ? "+" : "-",
    years: matches[2] === undefined ? 0 : matches[2] * 31536000,
    months: matches[3] === undefined ? 0 : matches[3] * 2592000,
    weeks: matches[4] === undefined ? 0 : matches[4] * 604800,
    days: matches[5] === undefined ? 0 : matches[5] * 86400,
    hours: matches[6] === undefined ? 0 : matches[6] * 3600,
    minutes: matches[7] === undefined ? 0 : matches[7] * 60,
    seconds: matches[8] === undefined ? 0 : parseFloat(matches[8]),
  };
  return values.years + values.months + values.weeks + values.days + values.hours + values.minutes + values.seconds;
} //ISO8601ToSeconds

function convertTwitchVODDuration(duration) {
  const durationRegex = /(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?/;
  const match = durationRegex.exec(duration);
  if (!match) {
    throw new Error("Invalid duration format");
  }
  const [, hours, minutes, seconds] = match;
  let totalSeconds = 0;
  if (hours) {
    totalSeconds += parseInt(hours) * 60 * 60;
  }
  if (minutes) {
    totalSeconds += parseInt(minutes) * 60;
  }
  if (seconds) {
    totalSeconds += parseInt(seconds);
  }
  return totalSeconds;
} //convertTwitchVODDuration

function secondsToTimeString(seconds) {
  let string = new Date(seconds * 1000).toISOString().slice(11, 19);
  if (string.startsWith("00:")) {
    return string.substring(3);
  } else {
    return string;
  }
} //secondsToTimeString

/**
 * Converts a time string to seconds
 * @param {string} timeString - Time in format "mm:ss", "hh:mm:ss", or just "ss"
 * @returns {number} - Total seconds
 */
function timeToSeconds(timeString) {
  // Handle empty or invalid input
  if (!timeString || typeof timeString !== "string") {
    return 0;
  }

  // Split the time string by colon
  const parts = timeString.trim().split(":");

  // Convert based on the format
  if (parts.length === 1) {
    // Format: "ss"
    return parseInt(parts[0], 10);
  } else if (parts.length === 2) {
    // Format: "mm:ss"
    const minutes = parseInt(parts[0], 10);
    const seconds = parseInt(parts[1], 10);
    return minutes * 60 + seconds;
  } else if (parts.length === 3) {
    // Format: "hh:mm:ss"
    const hours = parseInt(parts[0], 10);
    const minutes = parseInt(parts[1], 10);
    const seconds = parseInt(parts[2], 10);
    return hours * 3600 + minutes * 60 + seconds;
  } else {
    return 0;
  }
} //timeToSeconds

function timeStringToSeconds(duration) {
  const durationRegex = /(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?/;
  const match = durationRegex.exec(duration);
  if (!match) {
    return 0;
  }
  const [, hours, minutes, seconds] = match;
  let totalSeconds = 0;
  if (hours) {
    totalSeconds += parseInt(hours) * 60 * 60;
  }
  if (minutes) {
    totalSeconds += parseInt(minutes) * 60;
  }
  if (seconds) {
    totalSeconds += parseInt(seconds);
  }
  return totalSeconds;
} //timeStringToSeconds

function replacer(key, value) {
  if (value instanceof Map) {
    return {
      dataType: "Map",
      value: Array.from(value.entries()),
    };
  } else {
    return value;
  }
} //replacer
function reviver(key, value) {
  if (typeof value === "object" && value !== null) {
    if (value.dataType === "Map") {
      return new Map(value.value);
    }
  }
  return value;
} //reviver

/**
 * @description replace <, >, &, ', ", `, \ and / with HTML entities. - from https://github.com/validatorjs/validator.js
 * @param {*} str
 * @returns {*}
 */
function escapeString(str) {
  assertString(str);
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\//g, "&#x2F;")
    .replace(/\\/g, "&#x5C;")
    .replace(/`/g, "&#96;");
} //escapeString

/**
 * @description replace HTML encoded entities with <, >, &, ', ", `, \ and /. - from https://github.com/validatorjs/validator.js
 * @param {*} str
 * @returns {*}
 */
function unescapeString(str) {
  assertString(str);
  return str
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#x2F;/g, "/")
    .replace(/&#x5C;/g, "\\")
    .replace(/&#96;/g, "`")
    .replace(/&amp;/g, "&");
  // &amp; replacement has to be the last one to prevent
  // bugs with intermediate strings containing escape sequences
  // See: https://github.com/validatorjs/validator.js/issues/1827
} //unescapeString

function assertString(input) {
  let isString = typeof input === "string" || input instanceof String;
  if (!isString) {
    let invalidType = _typeof(input);
    if (input === null) invalidType = "null";
    else if (invalidType === "object") invalidType = input.constructor.name;
    throw new TypeError("Expected a string but received a ".concat(invalidType));
  }
} //assertString
