(function () {
  "use strict";

  /** @typedef {{ id: string; name: string; city: string; region: string; type: string; tags: string[]; image: string; basePrice: number; rating: number; reviews: number; genius?: boolean }} Property */

  /** @type {Property[]} */
  const POOL = [
    {
      id: "1",
      name: "Hotel Riviera Mare",
      city: "Liguria",
      region: "Italia",
      type: "Hotel",
      tags: ["Vista mare", "Colazione inclusa", "Spa"],
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      basePrice: 142,
      rating: 9.1,
      reviews: 1842,
      genius: true,
    },
    {
      id: "2",
      name: "Chalet Dolomiti View",
      city: "Cortina d'Ampezzo",
      region: "Italia",
      type: "Chalet",
      tags: ["Camino", "Parcheggio", "Animali ammessi"],
      image:
        "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80",
      basePrice: 289,
      rating: 9.4,
      reviews: 412,
      genius: true,
    },
    {
      id: "3",
      name: "B&B Il Vicolo",
      city: "Siena",
      region: "Italia",
      type: "Bed & breakfast",
      tags: ["Centro storico", "WiFi gratis"],
      image:
        "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
      basePrice: 98,
      rating: 8.7,
      reviews: 956,
    },
    {
      id: "4",
      name: "Resort Baia Blu",
      city: "Sardegna",
      region: "Italia",
      type: "Resort",
      tags: ["Piscina", "Spiaggia privata", "All inclusive"],
      image:
        "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80",
      basePrice: 215,
      rating: 8.9,
      reviews: 2301,
      genius: true,
    },
    {
      id: "5",
      name: "Urban Loft Design",
      city: "Milano",
      region: "Italia",
      type: "Appartamento",
      tags: ["Aria condizionata", "Cucina"],
      image:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      basePrice: 165,
      rating: 8.5,
      reviews: 678,
    },
    {
      id: "6",
      name: "Masseria degli Ulivi",
      city: "Puglia",
      region: "Italia",
      type: "Agriturismo",
      tags: ["Piscina", "Cena tipica"],
      image:
        "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800&q=80",
      basePrice: 178,
      rating: 9.2,
      reviews: 523,
      genius: true,
    },
    {
      id: "7",
      name: "Hotel Canal Grande",
      city: "Venezia",
      region: "Italia",
      type: "Hotel",
      tags: ["Vista canale", "Barca transfer"],
      image:
        "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800&q=80",
      basePrice: 310,
      rating: 9.0,
      reviews: 3102,
    },
    {
      id: "8",
      name: "Suite Etna Horizon",
      city: "Taormina",
      region: "Italia",
      type: "Suite",
      tags: ["Terrazza", "Idromassaggio"],
      image:
        "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
      basePrice: 245,
      rating: 9.3,
      reviews: 891,
      genius: true,
    },
    {
      id: "9",
      name: "Casa Vacanze Limone",
      city: "Lago di Garda",
      region: "Italia",
      type: "Casa vacanze",
      tags: ["Giardino", "Biciclette"],
      image:
        "https://images.unsplash.com/photo-1596436889106-be35e843f974?w=800&q=80",
      basePrice: 132,
      rating: 8.8,
      reviews: 234,
    },
    {
      id: "10",
      name: "Hotel Terme Relax",
      city: "Abano Terme",
      region: "Italia",
      type: "Hotel termale",
      tags: ["Terme", "Mezza pensione"],
      image:
        "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
      basePrice: 198,
      rating: 8.6,
      reviews: 1455,
    },
    {
      id: "11",
      name: "Villa Toscana Garden",
      city: "Firenze",
      region: "Italia",
      type: "Villa",
      tags: ["Piscina", "8 ospiti max"],
      image:
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
      basePrice: 420,
      rating: 9.5,
      reviews: 67,
      genius: true,
    },
    {
      id: "12",
      name: "Hostel Central Station",
      city: "Roma",
      region: "Italia",
      type: "Ostello",
      tags: ["Low cost", "Cucina comune"],
      image:
        "https://images.unsplash.com/photo-1555854877-bi0e368ffa19?w=800&q=80",
      basePrice: 45,
      rating: 7.9,
      reviews: 4521,
    },
    {
      id: "13",
      name: "Alpen Lodge Ski",
      city: "Bormio",
      region: "Italia",
      type: "Hotel",
      tags: ["Ski-in", "Deposito sci"],
      image:
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80",
      basePrice: 186,
      rating: 8.9,
      reviews: 712,
    },
    {
      id: "14",
      name: "Dimora Storica Palazzo",
      city: "Lecce",
      region: "Italia",
      type: "Dimora d'epoca",
      tags: ["Colazione gourmet", "Suite"],
      image:
        "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80",
      basePrice: 205,
      rating: 9.1,
      reviews: 334,
      genius: true,
    },
    {
      id: "15",
      name: "Eco Lodge Cinque Terre",
      city: "Monterosso",
      region: "Italia",
      type: "Eco-lodge",
      tags: ["Sostenibile", "Sentieri"],
      image:
        "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800&q=80",
      basePrice: 228,
      rating: 9.0,
      reviews: 445,
    },
    {
      id: "16",
      name: "Hotel Business Park",
      city: "Torino",
      region: "Italia",
      type: "Hotel",
      tags: ["Palestra", "Sala meeting"],
      image:
        "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80",
      basePrice: 112,
      rating: 8.4,
      reviews: 1890,
    },
    {
      id: "17",
      name: "Casale Umbro Olivi",
      city: "Perugia",
      region: "Italia",
      type: "Casale",
      tags: ["Silenzioso", "Degustazione olio"],
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      basePrice: 154,
      rating: 9.2,
      reviews: 198,
    },
    {
      id: "18",
      name: "Maremma Glamping",
      city: "Grosseto",
      region: "Italia",
      type: "Glamping",
      tags: ["Tenda lusso", "Stelle"],
      image:
        "https://images.unsplash.com/photo-1499696010180-025ef6e1a8e8?w=800&q=80",
      basePrice: 175,
      rating: 8.7,
      reviews: 612,
    },
    {
      id: "19",
      name: "Hotel Porticciolo",
      city: "Portofino",
      region: "Italia",
      type: "Hotel boutique",
      tags: ["Porto", "Ristorante stellato"],
      image:
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
      basePrice: 380,
      rating: 9.4,
      reviews: 289,
      genius: true,
    },
    {
      id: "20",
      name: "Appartamento Duomo View",
      city: "Napoli",
      region: "Italia",
      type: "Appartamento",
      tags: ["Vista Duomo", "Balcone"],
      image:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
      basePrice: 138,
      rating: 8.6,
      reviews: 421,
    },
    {
      id: "21",
      name: "Relais Langhe Wine",
      city: "Alba",
      region: "Italia",
      type: "Relais",
      tags: ["Cantina", "Degustazioni"],
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
      basePrice: 268,
      rating: 9.3,
      reviews: 156,
      genius: true,
    },
    {
      id: "22",
      name: "Hotel Congressi Fiera",
      city: "Bologna",
      region: "Italia",
      type: "Hotel",
      tags: ["Shuttle fiera", "Parking"],
      image:
        "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
      basePrice: 104,
      rating: 8.3,
      reviews: 2678,
    },
    {
      id: "23",
      name: "Isola Elba Cottage",
      city: "Porto Azzurro",
      region: "Italia",
      type: "Cottage",
      tags: ["Spiaggia vicina", "BBQ"],
      image:
        "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80",
      basePrice: 189,
      rating: 9.0,
      reviews: 367,
    },
    {
      id: "24",
      name: "Hotel Stazione Centrale",
      city: "Genova",
      region: "Italia",
      type: "Hotel",
      tags: ["Centro", "Colazione"],
      image:
        "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=800&q=80",
      basePrice: 95,
      rating: 8.2,
      reviews: 3422,
    },
    {
      id: "25",
      name: "Villa Amalfi Coast",
      city: "Positano",
      region: "Italia",
      type: "Villa",
      tags: ["Vista costiera", "Piscina a sfioro"],
      image:
        "https://images.unsplash.com/photo-1615460549969-36fa19521a11?w=800&q=80",
      basePrice: 520,
      rating: 9.6,
      reviews: 124,
      genius: true,
    },
    {
      id: "26",
      name: "Agriturismo Val d'Orcia",
      city: "Pienza",
      region: "Italia",
      type: "Agriturismo",
      tags: ["Panorama", "Prodotti km0"],
      image:
        "https://images.unsplash.com/photo-1602343162127-1e72850a61b4?w=800&q=80",
      basePrice: 142,
      rating: 9.1,
      reviews: 889,
    },
    {
      id: "27",
      name: "Capsule Hotel Future",
      city: "Palermo",
      region: "Italia",
      type: "Capsule hotel",
      tags: ["Design", "Centro"],
      image:
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
      basePrice: 62,
      rating: 8.1,
      reviews: 1102,
    },
    {
      id: "28",
      name: "Lake Como Retreat",
      city: "Bellagio",
      region: "Italia",
      type: "Hotel",
      tags: ["Lago", "Giardino all'italiana"],
      image:
        "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
      basePrice: 295,
      rating: 9.2,
      reviews: 756,
      genius: true,
    },
  ];

  function shuffle(array) {
    const a = array.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /** @type {Property[]} */
  let activeListings = shuffle(POOL).slice(0, 18);

  const els = {
    form: document.getElementById("search-form"),
    destination: document.getElementById("destination"),
    checkin: document.getElementById("checkin"),
    checkout: document.getElementById("checkout"),
    guests: document.getElementById("guests"),
    sort: document.getElementById("sort"),
    listings: document.getElementById("listings"),
    resultsCount: document.getElementById("results-count"),
    modal: document.getElementById("booking-modal"),
    modalBackdrop: document.getElementById("modal-backdrop"),
    modalBody: document.getElementById("modal-body"),
    modalClose: document.getElementById("modal-close"),
    modalCancel: document.getElementById("modal-cancel"),
    modalConfirm: document.getElementById("modal-confirm"),
    logoHome: document.getElementById("logo-home"),
  };

  function formatDateISO(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function parseISODate(s) {
    const [y, m, d] = s.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  function nightsBetween(checkinStr, checkoutStr) {
    const a = parseISODate(checkinStr);
    const b = parseISODate(checkoutStr);
    const ms = b - a;
    return Math.max(0, Math.round(ms / (1000 * 60 * 60 * 24)));
  }

  function formatItDate(iso) {
    const d = parseISODate(iso);
    return d.toLocaleDateString("it-IT", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  function setDefaultDates() {
    const today = new Date();
    const inDate = new Date(today);
    inDate.setDate(inDate.getDate() + 7);
    const outDate = new Date(inDate);
    outDate.setDate(outDate.getDate() + 3);
    els.checkin.value = formatDateISO(inDate);
    els.checkout.value = formatDateISO(outDate);
    els.checkin.min = formatDateISO(today);
    els.checkout.min = formatDateISO(inDate);
  }

  function guestMultiplier() {
    const g = parseInt(els.guests.value, 10) || 2;
    return 1 + (g - 2) * 0.08;
  }

  function totalForProperty(property, nights) {
    if (nights <= 0) return 0;
    return Math.round(property.basePrice * nights * guestMultiplier());
  }

  function filterListings(query) {
    const q = query.trim().toLowerCase();
    if (!q) return activeListings.slice();
    return activeListings.filter(function (p) {
      const hay = (
        p.name +
        " " +
        p.city +
        " " +
        p.region +
        " " +
        p.type +
        " " +
        p.tags.join(" ")
      ).toLowerCase();
      return hay.includes(q);
    });
  }

  function sortListings(list, mode) {
    const out = list.slice();
    if (mode === "price-asc") {
      out.sort(function (a, b) {
        return (
          totalForProperty(a, Math.max(1, currentNights())) -
          totalForProperty(b, Math.max(1, currentNights()))
        );
      });
    } else if (mode === "price-desc") {
      out.sort(function (a, b) {
        return (
          totalForProperty(b, Math.max(1, currentNights())) -
          totalForProperty(a, Math.max(1, currentNights()))
        );
      });
    } else if (mode === "rating") {
      out.sort(function (a, b) {
        return b.rating - a.rating;
      });
    }
    return out;
  }

  function currentNights() {
    return nightsBetween(els.checkin.value, els.checkout.value);
  }

  function render() {
    const nights = currentNights();
    const query = els.destination.value;
    let list = filterListings(query);
    list = sortListings(list, els.sort.value);

    if (nights <= 0) {
      els.resultsCount.textContent =
        "Seleziona un check-out successivo al check-in per vedere i prezzi.";
    } else {
      els.resultsCount.textContent =
        list.length +
        (list.length === 1 ? " struttura trovata" : " strutture trovate") +
        " · " +
        nights +
        (nights === 1 ? " notte" : " notti");
    }

    els.listings.innerHTML = "";
    if (list.length === 0) {
      els.listings.innerHTML =
        '<p class="results-count" style="grid-column:1/-1">Nessun risultato per questa ricerca. Prova un altro luogo o svuota il campo destinazione.</p>';
      return;
    }

    list.forEach(function (p) {
      const n = Math.max(0, nights);
      const total = totalForProperty(p, n || 1);
      const displayTotal = n > 0 ? total : "—";
      const nightsLabel =
        n > 0
          ? n + (n === 1 ? " notte" : " notti") + ", " + els.guests.value + " ospiti"
          : "Scegli le date";

      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML =
        '<div class="card-image-wrap">' +
        (p.genius
          ? '<span class="card-badge">Genius</span>'
          : '<span class="card-badge">' +
            escapeHtml(p.type) +
            "</span>") +
        '<button type="button" class="card-fav" aria-label="Salva">♡</button>' +
        '<img class="card-image" src="' +
        escapeHtml(p.image) +
        '" alt="" loading="lazy" />' +
        "</div>" +
        '<div class="card-body">' +
        "<h3 class=\"card-title\">" +
        escapeHtml(p.name) +
        "</h3>" +
        '<p class="card-location">' +
        escapeHtml(p.city) +
        ", " +
        escapeHtml(p.region) +
        "</p>" +
        '<div class="card-rating-row">' +
        '<span class="rating-pill">' +
        p.rating.toFixed(1) +
        "</span>" +
        '<span class="rating-label">' +
        labelRating(p.rating) +
        " · " +
        p.reviews.toLocaleString("it-IT") +
        " recensioni</span>" +
        "</div>" +
        '<div class="card-tags">' +
        p.tags
          .map(function (t) {
            return '<span class="tag">' + escapeHtml(t) + "</span>";
          })
          .join("") +
        "</div>" +
        '<div class="card-footer">' +
        '<button type="button" class="btn btn-primary btn-card" data-book="' +
        escapeHtml(p.id) +
        '">Prenota</button>' +
        '<div class="price-block">' +
        '<p class="price-nights">' +
        escapeHtml(nightsLabel) +
        "</p>" +
        '<p class="price-amount">' +
        (typeof displayTotal === "number"
          ? displayTotal.toLocaleString("it-IT") + " € <small>totale</small>"
          : displayTotal) +
        "</p>" +
        "</div>" +
        "</div>" +
        "</div>";

      els.listings.appendChild(card);
    });

    els.listings.querySelectorAll("[data-book]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-book");
        const prop = POOL.find(function (x) {
          return x.id === id;
        });
        if (prop) openModal(prop);
      });
    });
  }

  function labelRating(r) {
    if (r >= 9) return "Eccellente";
    if (r >= 8.5) return "Ottimo";
    if (r >= 8) return "Molto buono";
    return "Buono";
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let pendingProperty = null;

  function openModal(property) {
    const n = currentNights();
    if (n <= 0) {
      showToast("Controlla le date: il check-out deve essere dopo il check-in.");
      return;
    }
    pendingProperty = property;
    const total = totalForProperty(property, n);
    els.modalBody.innerHTML =
      "<p><strong>" +
      escapeHtml(property.name) +
      "</strong><br>" +
      escapeHtml(property.city) +
      "</p>" +
      "<p>Check-in: <strong>" +
      formatItDate(els.checkin.value) +
      "</strong><br>" +
      "Check-out: <strong>" +
      formatItDate(els.checkout.value) +
      "</strong></p>" +
      "<p>" +
      n +
      (n === 1 ? " notte" : " notti") +
      " · " +
      els.guests.options[els.guests.selectedIndex].text +
      "</p>" +
      "<p>Totale stimato: <strong>" +
      total.toLocaleString("it-IT") +
      " €</strong> (tasse incluse, demo)</p>";
    els.modal.hidden = false;
    els.modalBackdrop.hidden = false;
    els.modalConfirm.focus();
  }

  function closeModal() {
    els.modal.hidden = true;
    els.modalBackdrop.hidden = true;
    pendingProperty = null;
  }

  function showToast(msg) {
    const t = document.createElement("div");
    t.className = "toast";
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () {
      t.remove();
    }, 3200);
  }

  els.form.addEventListener("submit", function (e) {
    e.preventDefault();
    render();
  });

  els.sort.addEventListener("change", render);
  els.guests.addEventListener("change", render);
  els.checkin.addEventListener("change", function () {
    const inD = parseISODate(els.checkin.value);
    const outD = parseISODate(els.checkout.value);
    const minOut = new Date(inD);
    minOut.setDate(minOut.getDate() + 1);
    els.checkout.min = formatDateISO(minOut);
    if (outD <= inD) {
      els.checkout.value = formatDateISO(minOut);
    }
    render();
  });
  els.checkout.addEventListener("change", render);

  els.modalClose.addEventListener("click", closeModal);
  els.modalCancel.addEventListener("click", closeModal);
  els.modalBackdrop.addEventListener("click", closeModal);
  els.modalConfirm.addEventListener("click", function () {
    if (pendingProperty) {
      showToast("Prenotazione confermata per " + pendingProperty.name + "!");
    }
    closeModal();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !els.modal.hidden) closeModal();
  });

  els.logoHome.addEventListener("click", function (e) {
    e.preventDefault();
    els.destination.value = "";
    setDefaultDates();
    activeListings = shuffle(POOL).slice(0, 18);
    render();
  });

  setDefaultDates();
  render();
})();
