
const surprises = [
  {
    type: "memory",
    title: "Ein schöner Anfang",
    text: "Ich bin so froh, dass es dich gibt. Heute möchte ich daran erinnern, wie schön es ist, all die kleinen und großen Momente mit dir zu teilen.",
    photo: "1.jpeg",
    photoAlt: "Eine schöne gemeinsame Erinnerung"
  },
  {
    type: "voucher",
    title: "Ein Abend nur für uns",
    text: "Zeit füreinander ist das schönste Geschenk.",
    voucher: "Ein gemütlicher Filmabend – inklusive Snacks und deiner Filmauswahl."
  },
  {
    type: "music",
    title: "Unser Song",
    text: "Dieses Lied soll dich heute an uns erinnern.",
    spotifyLink: "https://open.spotify.com/track/6Hye4TXeYUXzU0tWofYdhC?si=1789bf110fbb46ef",
    spotifyLabel: "Lost in a Wave auf Spotify"
  },
  {
    type: "memory",
    title: "Weißt du noch?",
    text: "Denk heute an einen unserer schönsten gemeinsamen Ausflüge. Ich würde diesen Tag jederzeit wieder mit dir erleben.",
    photo: "2.jpeg",
    photoAlt: "Erinnerungsfoto"
  },
  {
    type: "voucher",
    title: "Kleine Auszeit",
    text: "Heute lassen wir den Alltag für einen Moment draußen.",
    voucher: "Ein gemeinsamer Spaziergang mit anschließendem Drink deiner Wahl."
  },
  {
    type: "music",
    title: "Ein Lied für dich",
    text: "Ein Song, den ich mit dir verbinde. Füge deinen Spotify-Link ein.",
    spotifyLink: "https://open.spotify.com/track/49edirvFZwWjxAMZJRg1hN?si=7121dd2f7a12470d",
    spotifyLabel: "Lovesong auf Spotify anhören"
  },
  {
    type: "memory",
    title: "Dein Lachen",
    text: "Einer meiner liebsten Momente ist, wenn wir zusammen lachen. Danke für all die schönen Augenblicke.",
    photo: "3.jpeg",
    photoAlt: "Ein gemeinsames Foto"
  },
  {
    type: "voucher",
    title: "Du bestimmst!",
    text: "Heute hast du die Wahl.",
    voucher: "Ein Date deiner Wahl – ich kümmere mich um die Planung."
  },
  {
    type: "memory",
    title: "Ein Lieblingsmoment",
    text: "Manchmal sind es die ganz normalen Tage, die zu den schönsten Erinnerungen werden.",
    photo: "4.jpeg",
    photoAlt: "Ein Lieblingsmoment"
  },
  {
    type: "music",
    title: "Kopfhörer auf",
    text: "Hier kommt ein weiterer Song für unsere kleine gemeinsame Playlist (Wenn wir dann mal eine machen XD).",
    spotifyLink: "https://open.spotify.com/track/5cNupHw6WZMRfFHTqsoACU?si=b24cf079affd440d",
    spotifyLabel: "Lonely God auf Spotify anhören"
  },
  {
    type: "voucher",
    title: "Ein Essen - à la Joni",
    text: "Essen Essen Essen",
    voucher: "Ein selbstgemachtes Essen (Von mir)"
  },
  {
    type: "memory",
    title: "Einfach du",
    text: "Ich mag die vielen kleinen Dinge an dir. Danke, dass du mein Leben schöner machst.",
    photo: "5.jpeg",
    photoAlt: "Ein Foto von uns"
  },
  {
    type: "voucher",
    title: "Kochabend",
    text: "Jetzt wird zusammen geschnippelt, gekocht und probiert.",
    voucher: "Wir kochen gemeinsam dein Lieblingsessen."
  },
  {
    type: "music",
    title: "Ein Lied mit Bedeutung",
    text: "Vielleicht kennst du es schon – vielleicht gefällt dir aber auch einfach nur der Titel ;)",
    spotifyLink: "https://open.spotify.com/track/4BmhwvgDZeR8epGCfDbXsF?si=0fb84bf3c0434b64",
    spotifyLabel: "Ginger auf Spotify anhören"
  },
  {
    type: "memory",
    title: "Unser kleines Abenteuer",
    text: "Ich freue mich auf alles, was wir noch gemeinsam entdecken werden.",
    photo: "6.jpeg",
    photoAlt: "Ein gemeinsames Abenteuer"
  },
  {
    type: "voucher",
    title: "Spieleabend",
    text: "Ein bisschen Wettbewerb darf sein – aber nur ein bisschen.",
    voucher: "Ein Spieleabend mit Knabbereien und deinem Lieblingsspiel."
  },
  {
    type: "memory",
    title: "Ein Ort, der dir gehört",
    text: "Ein ganz besonderer Ort :)",
    photo: "7.jpeg",
    photoAlt: "Ein besonderer Ort"
  },
  {
    type: "music",
    title: "Musik für deinen Tag",
    text: "Ein kleiner musikalischer Gruß von mir an dich.",
    spotifyLink: "https://open.spotify.com/track/76iQOPM8roxMDPDoq9KO21?si=c5ca99f25cb849fc",
    spotifyLabel: "Waiting auf Spotify anhören"
  },
  {
    type: "voucher",
    title: "Überraschungs-Date",
    text: "Das Ziel bleibt noch geheim – aber ich verspreche dir einen schönen Moment.",
    voucher: "Ein Überraschungs-Date, geplant von mir."
  },
  {
    type: "memory",
    title: "Danke für dich",
    text: "Danke für deine Zeit, deine Geduld und all die Momente, die wir miteinander teilen.",
    photo: "8.jpeg",
    photoAlt: "Eine schöne Erinnerung"
  },
  {
    type: "music",
    title: "Fast Weihnachten",
    text: "Noch ein Lied für unsere Playlist und für einen gemütlichen Dezemberabend.",
    spotifyLink: "https://open.spotify.com/track/2UxVAx0Ydcn4xs9FIRBczz?si=9f1534f286374618",
    spotifyLabel: "Carol of the Bells auf Spotify anhören"
  },
  {
    type: "voucher",
    title: "Wunsch frei",
    text: "Ein kleiner Wunsch darf heute in Erfüllung gehen.",
    voucher: "Du hast einen Wunsch frei – solange wir ihn zusammen umsetzen können."
  },
  {
    type: "memory",
    title: "Auf all das, was kommt",
    text: "Ich freue mich auf neue Erinnerungen, kleine Abenteuer und viele weitere Dezember mit dir.",
    photo: "9.jpeg",
    photoAlt: "Eine Erinnerung an uns"
  },
  {
    type: "final",
    title: "Frohe Weihnachten ❤️",
    text: "Ich hoffe, dieser Kalender hat dir jeden Tag eine kleine Freude gemacht. Das schönste Geschenk ist für mich, die Zeit mit dir teilen zu dürfen. Ich hab dich lieb.",
    photo: "10.jpeg",
    photoAlt: "Unser Weihnachtsfoto"
  }
];

const $ = id => document.getElementById(id);

const calendar = $("calendar");
const modal = $("modal");
const modalTitle = $("modal-title");
const modalKicker = $("modal-kicker");
const modalContent = $("modal-content");
const dateLabel = $("date-label");
const progressLabel = $("progress-label");
const hint = $("calendar-hint");
const confirmModal = $("confirm-modal");
const lightbox = $("lightbox");
const lightboxImage = $("lightbox-image");

const now = new Date();
const isDecember = now.getMonth() === 11;
const today = isDecember ? now.getDate() : 0;
const previewMode = new URLSearchParams(location.search).get("preview") === "1";

let pendingVoucherDay = null;
let photoGallery = [];
let currentPhotoIndex = 0;

dateLabel.textContent = isDecember
  ? `Dezember ${now.getFullYear()} · Eine Überraschung pro Tag`
  : "Ein Dezember voller kleiner Wunder";

/* Speicherung */

function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  } catch {
    return fallback;
  }
}

function getOpenedDays() {
  return readStorage("adventOpenedDays", []);
}

function getRedeemedVouchers() {
  return readStorage("adventRedeemedVouchers", {});
}

function saveOpenedDay(day) {
  const opened = getOpenedDays();

  if (!opened.includes(day)) {
    opened.push(day);
    localStorage.setItem("adventOpenedDays", JSON.stringify(opened));
  }
}

/* Fortschritt */

function updateProgress() {
  const unlockedCount = previewMode ? 24 : Math.min(today, 24);

  const openedCount = getOpenedDays()
    .filter(day => day <= unlockedCount).length;

  progressLabel.textContent = `${openedCount} von 24 geöffnet`;
}

/* Kalender-Türchen */

function makeDoor(day) {
  const unlocked = previewMode || (isDecember && day <= today);
  const opened = getOpenedDays().includes(day);

  const button = document.createElement("button");

  button.type = "button";
  button.className = "door" + (opened ? " opened" : "");
  button.disabled = !unlocked;

  button.setAttribute(
    "aria-label",
    unlocked
      ? `Türchen ${day} öffnen`
      : `Türchen ${day} ist noch verschlossen`
  );

  const number = document.createElement("span");
  number.className = "door-number";
  number.textContent = day;

  const caption = document.createElement("span");
  caption.className = "door-caption";
  caption.textContent = !unlocked
    ? "bald"
    : opened
      ? "♥ geöffnet"
      : "öffnen";

  button.append(number, caption);
  button.addEventListener("click", () => openDoor(day));

  return button;
}

/* Texte und Fotos */

function addText(parent, text) {
  const paragraph = document.createElement("p");
  paragraph.textContent = text || "";
  parent.appendChild(paragraph);
}

function getPhotoPath(filename) {
  return filename.startsWith("images/")
    ? filename
    : `images/${filename}`;
}

function addPhoto(parent, filename, alt) {
  if (!filename) return;

  const image = document.createElement("img");

  image.className = "modal-photo";
  image.src = getPhotoPath(filename);
  image.alt = alt || "Gemeinsame Erinnerung";
  image.loading = "lazy";

  image.addEventListener("click", () => {
    openLightbox(image.src, image.alt);
  });

  image.addEventListener("error", () => {
    image.remove();

    const note = document.createElement("p");
    note.className = "photo-note";
    note.textContent = `Foto nicht gefunden: ${getPhotoPath(filename)}`;

    parent.appendChild(note);
  });

  parent.appendChild(image);
}

/* Überraschung anzeigen */

function renderSurprise(day) {
  const item = surprises[day - 1];

  modalContent.replaceChildren();

  if (!item) {
    addText(modalContent, "Hier wartet eine Überraschung auf dich. ❤️");
    return;
  }

  addText(modalContent, item.text);

  if (item.voucher) {
    const voucher = document.createElement("div");
    voucher.className = "voucher";

    const label = document.createElement("span");
    label.className = "voucher-label";
    label.textContent = "GUTSCHEIN FÜR DICH";

    const title = document.createElement("strong");
    title.textContent = item.voucher;

    voucher.append(label, title);

    const redeemed = getRedeemedVouchers()[day];

    const redeemButton = document.createElement("button");
    redeemButton.className = "redeem-button";
    redeemButton.type = "button";

    if (redeemed) {
      redeemButton.disabled = true;
      redeemButton.textContent = `✓ Eingelöst am ${redeemed.date}`;
    } else {
      redeemButton.textContent = "Gutschein einlösen ♥";

      redeemButton.addEventListener("click", () => {
        openRedeemPopup(day);
      });
    }

    voucher.appendChild(redeemButton);
    modalContent.appendChild(voucher);
  }

  addPhoto(
    modalContent,
    item.photo || "",
    item.photoAlt
  );

  if (item.spotifyLink) {
    const spotifyId = getSpotifyTrackId(item.spotifyLink);

    if (spotifyId) {
      const embed = document.createElement("iframe");

      embed.className = "spotify-embed";
      embed.src = `https://open.spotify.com/embed/track/${spotifyId}?utm_source=generator`;
      embed.title = item.spotifyLabel || "Spotify-Player";
      embed.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
      embed.loading = "lazy";

      modalContent.appendChild(embed);
    }

    const link = document.createElement("a");

    link.className = "spotify-link";
    link.href = item.spotifyLink;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = `♫ ${item.spotifyLabel || "Auf Spotify anhören"}`;

    modalContent.appendChild(link);
  }
}

function getSpotifyTrackId(url) {
  try {
    const parts = new URL(url).pathname.split("/").filter(Boolean);
    const index = parts.indexOf("track");

    return index >= 0 ? parts[index + 1] : "";
  } catch {
    return "";
  }
}

/* Türchen öffnen */

function openDoor(day) {
  if (!previewMode && (!isDecember || day > today)) {
    return;
  }

  const item = surprises[day - 1];

  modalKicker.textContent = `TÜRCHEN ${String(day).padStart(2, "0")}`;
  modalTitle.textContent = item?.title || "Eine Überraschung für dich";

  renderSurprise(day);

  modal.classList.add("visible");
  modal.setAttribute("aria-hidden", "false");

  document.body.classList.add("no-scroll");

  saveOpenedDay(day);

  const door = calendar.children[day - 1];

  door.classList.add("opened");
  door.querySelector(".door-caption").textContent = "♥ geöffnet";
  door.setAttribute("aria-label", `Türchen ${day}, geöffnet`);

  updateProgress();
}

function closeModal() {
  modal.classList.remove("visible");
  modal.setAttribute("aria-hidden", "true");

  if (
    !confirmModal.classList.contains("visible") &&
    !lightbox.classList.contains("visible")
  ) {
    document.body.classList.remove("no-scroll");
  }
}

/* Gutschein-Popup */

function openRedeemPopup(day) {
  pendingVoucherDay = day;

  const item = surprises[day - 1];

  $("confirm-text").textContent =
    `Möchtest du den Gutschein „${item.voucher}“ wirklich einlösen?`;

  confirmModal.classList.add("visible");
  confirmModal.setAttribute("aria-hidden", "false");
}

function closeRedeemPopup() {
  confirmModal.classList.remove("visible");
  confirmModal.setAttribute("aria-hidden", "true");

  pendingVoucherDay = null;
}

function confirmRedeem() {
  if (pendingVoucherDay === null) return;

  const redeemed = getRedeemedVouchers();

  redeemed[pendingVoucherDay] = {
    redeemed: true,
    date: new Date().toLocaleDateString("de-DE")
  };

  localStorage.setItem(
    "adventRedeemedVouchers",
    JSON.stringify(redeemed)
  );

  const day = pendingVoucherDay;

  closeRedeemPopup();
  renderSurprise(day);
}

/* Foto-Großansicht */

function collectPhotos() {
  photoGallery = surprises
    .map((item, index) => ({
      src: item.photo ? getPhotoPath(item.photo) : "",
      alt: item.photoAlt || `Foto zu Türchen ${index + 1}`
    }))
    .filter(photo => photo.src);
}

function openLightbox(src, alt) {
  collectPhotos();

  let index = photoGallery.findIndex(photo => photo.src === src);

  if (index < 0) {
    photoGallery.push({ src, alt });
    index = photoGallery.length - 1;
  }

  currentPhotoIndex = index;

  showLightboxPhoto();

  lightbox.classList.add("visible");
  lightbox.setAttribute("aria-hidden", "false");

  document.body.classList.add("no-scroll");
}

function showLightboxPhoto() {
  const photo = photoGallery[currentPhotoIndex];

  if (!photo) return;

  lightboxImage.src = photo.src;
  lightboxImage.alt = photo.alt;
}

function closeLightbox() {
  lightbox.classList.remove("visible");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";

  if (
    !modal.classList.contains("visible") &&
    !confirmModal.classList.contains("visible")
  ) {
    document.body.classList.remove("no-scroll");
  }
}

function changeLightboxPhoto(direction) {
  if (!photoGallery.length) return;

  currentPhotoIndex =
    (currentPhotoIndex + direction + photoGallery.length) %
    photoGallery.length;

  showLightboxPhoto();
}

/* Kalender erstellen */

for (let day = 1; day <= 24; day++) {
  calendar.appendChild(makeDoor(day));
}

if (!isDecember && !previewMode) {
  hint.textContent =
    "Ab dem 1. Dezember öffnet sich jeden Tag ein neues Türchen. ✨";
} else if (today > 24 && !previewMode) {
  hint.textContent =
    "Alle Türchen sind freigeschaltet – viel Freude beim Entdecken! ❤️";
} else {
  hint.textContent =
    "Vergangene Türchen bleiben geöffnet. Komm morgen für die nächste Überraschung zurück. ✨";
}

updateProgress();

/* Klick-Ereignisse */

$("close-button").addEventListener("click", closeModal);
$("done-button").addEventListener("click", closeModal);

modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});

$("confirm-close").addEventListener("click", closeRedeemPopup);
$("cancel-redeem").addEventListener("click", closeRedeemPopup);
$("confirm-redeem").addEventListener("click", confirmRedeem);

confirmModal.addEventListener("click", event => {
  if (event.target === confirmModal) closeRedeemPopup();
});

$("lightbox-close").addEventListener("click", closeLightbox);

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});

$("lightbox-prev").addEventListener("click", () => {
  changeLightboxPhoto(-1);
});

$("lightbox-next").addEventListener("click", () => {
  changeLightboxPhoto(1);
});

/* Tastatursteuerung */

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (lightbox.classList.contains("visible")) {
      closeLightbox();
    } else if (confirmModal.classList.contains("visible")) {
      closeRedeemPopup();
    } else {
      closeModal();
    }
  }

  if (lightbox.classList.contains("visible") && event.key === "ArrowRight") {
    changeLightboxPhoto(1);
  }

  if (lightbox.classList.contains("visible") && event.key === "ArrowLeft") {
    changeLightboxPhoto(-1);
  }
});

/* Wischgesten auf dem Handy */

let touchStartX = 0;

lightbox.addEventListener("touchstart", event => {
  touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

lightbox.addEventListener("touchend", event => {
  const delta =
    event.changedTouches[0].screenX - touchStartX;

  if (Math.abs(delta) > 55) {
    changeLightboxPhoto(delta < 0 ? 1 : -1);
  }
}, { passive: true });
