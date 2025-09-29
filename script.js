// signup.js
document.addEventListener("DOMContentLoaded", () => {
  const signupForm = document.getElementById("signupForm");

  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();

      // Simulate signup success (you can replace with API call)
      const username = document.getElementById("signupName").value;
      const email = document.getElementById("signupEmail").value;
      const password = document.getElementById("signupPassword").value;

      if (username && email && password) {
        // alert("Signup successful! Redirecting to homepage...");

        localStorage.setItem("username", username);

        window.location.href = "/index"; // index page
      } else {
        alert("Please fill all fields.");
      }
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const userNameSpan = document.getElementById("userName");

  // Get username from localStorage
  const username = localStorage.getItem("username");

  if (username && userNameSpan) {
    userNameSpan.textContent = username;
  }
});


document.addEventListener("DOMContentLoaded", () => {
  const logoutBtn = document.getElementById("logoutBtn");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      // Clear any stored session info (if using localStorage/sessionStorage)
      sessionStorage.clear();
      localStorage.clear();

      // alert("You have been logged out.");
      window.location.href = "/"; // redirect to login page
    });
  }
});



// login.js
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      // Simulate login success (replace with API call)
      const email = document.getElementById("loginEmail").value;
      const password = document.getElementById("loginPassword").value;

      if (email && password) {
        // alert("Login successful! Redirecting to homepage...");
        window.location.href = "/index"; // index page
      } else {
        alert("Please enter valid credentials.");
      }
    });
  }
});



// Utility function to fill a category section with images
function fillCategory(sectionId, images) {
  const section = document.querySelector(`#${sectionId} .grid`);
  if (!section) return;
  section.innerHTML = images.map(img =>
    `<img src="${img}" alt="${sectionId}" style="max-width:150px; margin:5px;">`
  ).join("");
}

// Fashion suggestions database
const fashionSuggestion = {
  Pear: {
    casual: {
      clothes: ["/static/images/hourglass_party_shoes1.webp"],
      footwear: ["/static/images/hourglass_party_shoes1.webp"],
      hairstyle: ["/static/images/hourglass_party_shoes1.webp"],
      jewellery: ["/static/images/hourglass_party_shoes1.webp"],
    },
    party: {
      clothes: ["/static/images/hourglass_party_shoes1.webp"],
      footwear: ["/static/images/hourglass_party_shoes1.webp"],
      hairstyle: ["/static/images/hourglass_party_hair1.webp"],
      jewellery: ["/static/images/hourglass_party_jewel1.webp"]
    }
  },
  Rectangle: {
    casual: {
      clothes: ["/static/hourglass_test.webp"],
      footwear: ["/static/images/rectangle_casual_shoes1.webp"],
      hairstyle: ["/static/images/rectangle_casual_hair1.webp"],
      jewellery: ["/static/images/rectangle_casual_jewel1.webp"]
    }
  }
};

// Run once DOM is ready
document.addEventListener("DOMContentLoaded", function () {
  const occasionSelect = document.getElementById("occasionSelect");

  function showSuggestions() {
    if (!predictedBodyType) return; // predicted body type injected from Flask ({{ result }})
    const occasion = occasionSelect.value.toLowerCase();

    const bodySuggestions =
      fashionSuggestions[predictedBodyType] &&
      fashionSuggestions[predictedBodyType][occasion];

    if (!bodySuggestions) {
      // clear all grids if no suggestions
      ["clothes", "footwear", "hairstyle", "jewellery"].forEach(cat =>
        fillCategory(cat, [])
      );
      return;
    }

    // Fill categories with images
    fillCategory("clothes", bodySuggestions.clothes || []);
    fillCategory("footwear", bodySuggestions.footwear || []);
    fillCategory("hairstyle", bodySuggestions.hairstyle || []);
    fillCategory("jewellery", bodySuggestions.jewellery || []);
  }

  // Listen to dropdown change
  occasionSelect.addEventListener("change", showSuggestions);

  // Show default suggestions on page load
  showSuggestions();
});

if (photoInput) {
  photoInput.addEventListener("change", () => {
    const file = photoInput.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        photoPreview.src = e.target.result;
        photoPreview.style.display = "block";
      };
      reader.readAsDataURL(file);
    }
  });
}

//new
// Utility function to fill a category section with images + labels
function fillCategory(sectionId, items) {
  const section = document.querySelector(`#${sectionId} .grid`);
  if (!section) return;

  section.innerHTML = items.map(item =>
    `<div style="display:inline-block; text-align:center; margin:10px;">
       <img src="${item.src}" alt="${sectionId}" style="max-width:150px; display:block; margin:auto;">
       <p style="margin-top:5px; font-size:14px; color:#333;">${item.label}</p>
     </div>`
  ).join("");
}


const fashionSuggestions = {
  Hourglass: {
    casual: {
      clothes: [
        { src: "/static/suggest_Images/Hourglass/casual/hourglass_casual_cloth.jpg", label: "Fitted tops, high-waisted jeans, wrap dresses" }
      ],
      footwear: [
        { src: "/static/suggest_Images/Hourglass/casual/hourglass_footwear.jpg", label: "Ballet flats or sneakers" }
      ],
      hairstyle: [
        { src: "/static/suggest_Images/Hourglass/casual/hourglass_hairstyle.jpg", label: "Loose waves or ponytail" }
      ],
      jewellery: [
        { src: "/static/suggest_Images/Hourglass/casual/hourglass_jewellery.jpg", label: "Minimal chains & stud earrings" }
      ]
    },
    party: {
      clothes: [
        { src: "/static/suggest_Images/Hourglass/party/hourglass_party_cloth.jpg", label: "Bodycon dress or peplum top with skirt" }
      ],
      footwear: [
        { src: "/static/suggest_Images/Hourglass/party/hourglass_party_footwear.jpg", label: "High heels or ankle strap sandals" }
      ],
      hairstyle: [
        { src: "/static/suggest_Images/Hourglass/party/hourglass_party_hairstyle.jpg", label: "Hollywood curls or bun" }
      ],
      jewellery: [
        { src: "/static/suggest_Images/Hourglass/party/hourglass_party_jewellery.jpg", label: "Dangling earrings & statement bracelet" }
      ]
    },
    wedding: {
      clothes: [
        { src: "/static/suggest_Images/Hourglass/wedding/hourglass_wedding_cloth.jpg", label: "Mermaid gown or saree with defined waist" }
      ],
      footwear: [
        { src: "/static/suggest_Images/Hourglass/wedding/hourglass_wedding_footwear.jpg", label: "Heels with embellishments" }
      ],
      hairstyle: [
        { src: "/static/suggest_Images/Hourglass/wedding/hourglass_wedding_hairstyle.jpg", label: "Elegant updo with hair accessories" }
      ],
      jewellery: [
        { src: "/static/suggest_Images/Hourglass/wedding/hourglass_wedding_jewellery.jpg", label: "Choker set with bangles" }
      ]
    },
    office: {
      clothes: [
        { src: "/static/suggest_Images/Hourglass/office/hourglass_office_cloth.jpg", label: "Tailored blazers, pencil skirts, sheath dresses" }
      ],
      footwear: [
        { src: "/static/suggest_Images/Hourglass/office/hourglass_office_footwear.jpg", label: "Block heels or loafers" }
      ],
      hairstyle: [
        { src: "/static/suggest_Images/Hourglass/office/hourglass_office_hairstyle.jpg", label: "Straight hair or low bun" }
      ],
      jewellery: [
        { src: "/static/suggest_Images/Hourglass/office/hourglass_office_jewellery.jpg", label: "Pearl studs & thin chain" }
      ]
    }
  },

  Rectangle: {
    casual: {
      clothes: [
        { src: "/static/suggest_Images/rectangle/casual/R_casual_cloth.jpg", label: "Peplum tops, belted dresses, A-line skirts" }
      ],
      footwear: [
        { src: "/static/suggest_Images/rectangle/casual/R_casual_footwear.jpg", label: "Slip-ons or wedges" }
      ],
      hairstyle: [
        { src: "/static/suggest_Images/rectangle/casual/R_casual_hairstyle.jpg", label: "Beach waves or layered cut" }
      ],
      jewellery: [
        { src: "/static/suggest_Images/rectangle/casual/R_casual_jwellary.jpg", label: "Layered necklaces & hoops" }
      ]
    },
    party: {
      clothes: [
        { src: "/static/suggest_Images/rectangle/Party/R_party_cloth.jpg", label: "Sequin dress with belt or ruffled gown" }
      ],
      footwear: [
        { src: "/static/suggest_Images/rectangle/Party/R_party_footwear.jpg", label: "Strappy heels" }
      ],
      hairstyle: [
        { src: "/static/suggest_Images/rectangle/Party/R_party_hairstyle.jpg", label: "Messy curls or side-swept waves" }
      ],
      jewellery: [
        { src: "/static/suggest_Images/rectangle/Party/R_party_jwellery.jpg", label: "Statement necklace & chandelier earrings" }
      ]
    },
    wedding: {
      clothes: [
        { src: "/static/suggest_Images/rectangle/wedding/R_wedding_cloth.jpg", label: "Ball gown or lehenga with detailed embroidery" }
      ],
      footwear: [
        { src: "/static/suggest_Images/rectangle/wedding/R_wedding_footwear.jpg", label: "Golden/silver stilettos" }
      ],
      hairstyle: [
        { src: "/static/suggest_Images/rectangle/wedding/R_wedding_hairstyle.jpg", label: "Braided bun with flowers" }
      ],
      jewellery: [
        { src: "/static/suggest_Images/rectangle/wedding/R_wedding_jwellery.jpg", label: "Heavy earrings & layered necklace" }
      ]
    },
    office: {
      clothes: [
        { src: "/static/suggest_Images/rectangle/office/R_office_cloth.jpg", label: "Structured blouses, belted trousers, sheath dresses" }
      ],
      footwear: [
        { src: "/static/suggest_Images/rectangle/office/R_office_footwear.jpg", label: "Kitten heels or loafers" }
      ],
      hairstyle: [
        { src: "/static/suggest_Images/rectangle/office/R_office_hairstyle.jpg", label: "Sleek ponytail or straight bob" }
      ],
      jewellery: [
        { src: "/static/suggest_Images/rectangle/office/R_office_jwellery.jpg", label: "Simple studs & bracelet" }
      ]
    }
  },

  Triangle: {
    casual: {
      clothes: [
        { src: "/static/suggest_Images/Triangle/casual/T_casual_cloth.jpg", label: "Boat neck tops, A-line skirts, straight trousers" }
      ],
      footwear: [
        { src: "/static/suggest_Images/Triangle/casual/T_casual_footwear.jpg", label: "Sneakers or low wedges" }
      ],
      hairstyle: [
        { src: "/static/suggest_Images/Triangle/casual/T_casual_hairstyle.jpg", label: "Half-up style or wavy layers" }
      ],
      jewellery: [
        { src: "/static/suggest_Images/Triangle/casual/T_casual_bracelet.jpg", label: "Drop earrings & delicate bracelets" },
        { src: "/static/suggest_Images/Triangle/casual/T_casual_earring.jpg", label: "Drop earrings & delicate bracelets" }
      ]
    },
    party: {
      clothes: [
        { src: "/static/suggest_Images/Triangle/Party/T_party_cloth.jpg", label: "Off-shoulder gowns or embellished tops" }
      ],
      footwear: [
        { src: "/static/suggest_Images/Triangle/Party/T_party_footwear.jpg", label: "Pointed-toe heels" }
      ],
      hairstyle: [
        { src: "/static/suggest_Images/Triangle/Party/T_party_hairstyle.jpg", label: "Soft curls or side bun" }
      ],
      jewellery: [
        { src: "/static/suggest_Images/Triangle/Party/T_party_jwellery.jpg", label: "Dangling earrings & cocktail ring" }
      ]
    },
    wedding: {
      clothes: [
        { src: "/static/suggest_Images/Triangle/wedding/T_wedding_cloth.jpg", label: "A-line lehenga or gown balancing shoulders" }
      ],
      footwear: [
        { src: "/static/suggest_Images/Triangle/wedding/T_triangle_footwear.jpg", label: "Embroidered heels" }
      ],
      hairstyle: [
        { src: "/static/suggest_Images/Triangle/wedding/T_wedding_hairstyle.jpg", label: "Voluminous bun with accessories" }
      ],
      jewellery: [
        { src: "/static/suggest_Images/Triangle/wedding/T_wedding_jwellery.jpg", label: "Long necklace & maang tikka" }
      ]
    },
    office: {
      clothes: [
        { src: "/static/suggest_Images/Triangle/office/T_office_cloth.jpg", label: "V-neck blouses, structured blazers, straight pants" }
      ],
      footwear: [
        { src: "/static/suggest_Images/Triangle/office/T_office_footwear.jpg", label: "Low block heels" }
      ],
      hairstyle: [
        { src: "/static/suggest_Images/Triangle/office/T_office_hairstyle.jpg", label: "Straight hair or sleek ponytail" }
      ],
      jewellery: [
        { src: "/static/suggest_Images/Triangle/office/T_office_jwellery.jpg", label: "Pearl studs & slim watch" }
      ]
    }
  },

  "Inverted Triangle": {
    casual: {
      clothes: [
        { src: "/static/suggest_Images/InvertedTriangle/casual/inverted_tri_casualwear.png", label: "V-neck tops, flared pants, flowy skirts" }
      ],
      footwear: [
        { src: "/static/suggest_Images/InvertedTriangle/casual/inverted_tri_casualwear_footwear.png", label: "Slip-on sandals or sneakers" }
      ],
      hairstyle: [
        { src: "/static/suggest_Images/InvertedTriangle/casual/inverted_tri_casualwear_hairstyle.png", label: "Layered bob or side part waves" }
      ],
      jewellery: [
        { src: "/static/suggest_Images/InvertedTriangle/casual/inverted_tri_casualwear_jwel.png", label: "Minimal chains & small hoops" }
      ]
    },
    party: {
      clothes: [
        { src: "/static/suggest_Images/InvertedTriangle/party/inverted_tri_partwear.png", label: "A-line dresses, peplum skirts, halter tops" }
      ],
      footwear: [
        { src: "/static/suggest_Images/InvertedTriangle/party/inverted_tri_partywear_footwear.png", label: "Chunky heels or wedges" }
      ],
      hairstyle: [
        { src: "/static/suggest_Images/InvertedTriangle/party/inverted_tri_partywear_hairstyle.png", label: "Textured curls or updo" }
      ],
      jewellery: [
        { src: "/static/suggest_Images/InvertedTriangle/party/inverted_tri_partywear_jwel.png", label: "Statement earrings & cuff bracelet" }
      ]
    },
    wedding: {
      clothes: [
        { src: "/static/suggest_Images/InvertedTriangle/wedding/inverted_tri_wedding.png", label: "Flared lehenga, princess gown, saree with volume skirt" }
      ],
      footwear: [
        { src: "/static/suggest_Images/InvertedTriangle/wedding/inverted_tri_wedding_footwear.png", label: "High embellished heels" }
      ],
      hairstyle: [
        { src: "/static/suggest_Images/InvertedTriangle/wedding/in_tri_wedding_hairstyle.png", label: "Loose curls with tiara or bun" }
      ],
      jewellery: [
        { src: "/static/suggest_Images/InvertedTriangle/wedding/inverted_tri_wedding_jwel.png", label: "Choker with long necklace & jhumkas" }
      ]
    },
    office: {
      clothes: [
        { src: "/static/suggest_Images/InvertedTriangle/office/inverted_triangle_officewear.png", label: "Peplum tops, wide-leg trousers, A-line dresses" }
      ],
      footwear: [
        { src: "/static/suggest_Images/InvertedTriangle/office/inverted_triangle_officewear_footwear.png", label: "Medium block heels" }
      ],
      hairstyle: [
        { src: "/static/suggest_Images/InvertedTriangle/office/inverted_triangle_officewear_hairstyle.png", label: "Straight layers or sleek bun" }
      ],
      jewellery: [
        { src: "/static/suggest_Images/InvertedTriangle/office/inverted_triangle_officewear_jwel.png", label: "Delicate studs & chain bracelet" }
      ]
    }
  },

  Pear: {
    casual: {
      clothes: [
        { src: "/static/suggest_Images/pear/casual/pear_casualwear.png", label: "A-line skirts, boat neck tops, structured jackets" }
      ],
      footwear: [
        { src: "/static/suggest_Images/pear/casual/pear_casualwear_footwear.png", label: "Ballet flats or wedge sandals" }
      ],
      hairstyle: [
        { src: "/static/suggest_Images/pear/casual/pear_casualwear_hairstyle.png", label: "Soft waves or layered shoulder cut" }
      ],
      jewellery: [
        { src: "/static/suggest_Images/pear/casual/casualwear_jwel.png", label: "Choker necklaces & small hoops" }
      ]
    },
    party: {
      clothes: [
        { src: "/static/suggest_Images/pear/patry/pear_partywear.png", label: "Fit and flare dress, off-shoulder gowns, peplum tops" }
      ],
      footwear: [
        { src: "/static/suggest_Images/Pear/party/pear_party_footwear.jpg", label: "Pointed-toe heels or ankle strap sandals" }
      ],
      hairstyle: [
        { src: "/static/suggest_Images/pear/patry/pear_partywear_hairstyle.png", label: "Side-swept curls or half updo" }
      ],
      jewellery: [
        { src: "/static/suggest_Images/pear/patry/pear_partywear_jwel.png", label: "Dangling earrings & statement bracelet" }
      ]
    },
    wedding: {
      clothes: [
        { src: "/static/suggest_Images/pear/wedding/pear_wedding_outfit.png", label: "Lehenga with detailed blouse, Anarkali with heavy upper design, saree with embellished pallu" }
      ],
      footwear: [
        { src: "/static/suggest_Images/pear/wedding/pear_wedding_footwear.png", label: "Traditional juttis or embellished heels" }
      ],
      hairstyle: [
        { src: "/static/suggest_Images/pear/wedding/pear_wedding_hairstyle.png", label: "Braided bun or side curls with accessories" }
      ],
      jewellery: [
        { src: "/static/suggest_Images/pear/wedding/pear_wedding_jwel.png", label: "Choker set, maang tikka & bangles" }
      ]
    },
    office: {
      clothes: [
        { src: "/static/suggest_Images/pear/office/pear_officewear.png", label: "Tailored blazers, straight trousers, collared tops" }
      ],
      footwear: [
        { src: "/static/suggest_Images/pear/office/pear_officewear_footwear.png", label: "Block heels or loafers" }
      ],
      hairstyle: [
        { src: "/static/suggest_Images/pear/office/pear_officewear_hairstyle.png", label: "Straight ponytail or neat bun" }
      ],
      jewellery: [
        { src: "/static/suggest_Images/pear/office/pear_officewear_jwel.png", label: "Minimal studs & delicate bracelet" }
      ]
    }
  }
};

const src = "https://www.jotform.com/s/umd/00e85fe6d7f/for-embedded-agent.js";
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = function() {
      window.AgentInitializer.init({
        agentRenderURL: "https://www.jotform.com/agent/019836f0cb2e76ac875670d2dd82407047c7",
        rootId: "JotformAgent-019836f0cb2e76ac875670d2dd82407047c7",
        formID: "019836f0cb2e76ac875670d2dd82407047c7",
        contextID: "0198373910fc7fa1b359ba25519d60c185e8",
        initialContext: "",
        queryParams: ["skipWelcome=1","maximizable=1","skipWelcome=1","maximizable=1'"],
        domain: "https://www.jotform.com",
        isDraggable: false,
        background: "linear-gradient(180deg, #D3CBF4 0%, #D3CBF4 100%)",
        buttonBackgroundColor: "#8797FF",
        buttonIconColor: "#01091B",
        inputTextColor: "#EAE9FF",
        variant: false,
        customizations: {"greeting":"Yes","greetingMessage":"Hello, gorgeous! I’m your StyleBot ","pulse":"Yes","position":"right"},
        isVoice: false,
        isVoiceWebCallEnabled: true
      });
    };
    document.head.appendChild(script);