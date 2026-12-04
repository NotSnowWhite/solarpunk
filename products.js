const products = {
    umbrella: {
        title: "A Truly Green Umbrella",
        description: "Protect yourself from the rain and water your microgreens with this truly green umbrella. The top is a garden of your own making. This version is sporting a chia garden top. A freshness you can feel, see, and taste!",
        images: [
            { src: "assets/images/umbrellaPorchUpdated.png", alt: "Garden-covered umbrella displayed on a patio" },
            { src: "assets/images/rainUpdated.png", alt: "Person using the green garden umbrella in the rain" },
            { src: "assets/images/walkingUpdated.png", alt: "Person walking beneath the garden umbrella" },
            { src: "assets/images/swingUpdated.png", alt: "View of the umbrella on a swing" }
        ]
    },
    "grow-light": {
        title: "Lightbulb Grow Light Gardens",
        description: "Transform your space with a Lightbulb Grow Light Garden! These lightbulbs do more than light up an area; they also give your plants a place to live while providing the light they need to thrive. Beets, peas, sunflowers, and more! Brighten up your home and meals with these functional, adorable little lightbulbs.",
        images: [
            { src: "assets/images/LitBeets.png", alt: "Beet seedling growing inside a lightbulb" },
            { src: "assets/images/beetsLit2.jpg", alt: "Close view of the beet lightbulb garden" },
            { src: "assets/images/peaslit2.jpg", alt: "Pea shoot growing from a lightbulb planter" },
            { src: "assets/images/sunflowerLit.jpg", alt: "Sunflower seedling growing in a lightbulb planter" }
        ]
    },
    "puppy-plant": {
        title: "Puppy Plant",
        description: "Who doesn't love a helpful pal? Meet the Puppy Plant, your cute new companion sure to brighten your day and your space! Puppy Plant just needs a regular spritz of water to stay nice and green, and giving it a trim also serves a tasty snack. Plus, it has a light to brighten up your space!",
        images: [
            { src: "assets/images/DogLightOn.jpg", alt: "Puppy-shaped planter illuminated with its grow light" },
            { src: "assets/images/dog1.jpg", alt: "Puppy planter viewed from the front" },
            { src: "assets/images/dog2.jpg", alt: "Puppy planter with its sprouts growing" },
            { src: "assets/images/dog3.jpg", alt: "Puppy planter viewed from another angle" }
        ]
    },
    "keyboard-planter": {
        title: "Keyboard Planter",
        description: "Transform your workspace with the Keyboard Planter! This unique item combines the functionality of a keyboard with the beauty of a garden. Watch as your favorite plants grow from the keys, creating a living, breathing piece of art on your desk.",
        images: [
            { src: "assets/images/keyboardFront.jpg", alt: "Keyboard planter viewed from the front" },
            { src: "assets/images/keyboardSide.jpg", alt: "Side view of the keyboard planter" },
            { src: "assets/images/keyboardSlant.jpg", alt: "Angled view of the keyboard planter" },
            { src: "assets/images/monitor.jpg", alt: "Keyboard planter displayed beneath a monitor" }
        ]
    }
};

const productDialog = document.querySelector("#product-dialog");
const dialogTitle = document.querySelector("#product-dialog-title");
const dialogDescription = document.querySelector("#product-dialog-description");
const dialogHero = document.querySelector("#product-dialog-hero");
const productThumbnails = document.querySelector("#product-thumbnails");
const closeDialogButton = document.querySelector(".productDialogClose");

function showProduct(productKey) {
    const product = products[productKey];
    if (!product) return;

    dialogTitle.textContent = product.title;
    dialogDescription.textContent = product.description;
    dialogHero.src = product.images[0].src;
    dialogHero.alt = product.images[0].alt;
    productThumbnails.replaceChildren();

    product.images.slice(1).forEach((image, index) => {
        const thumbnailButton = document.createElement("button");
        thumbnailButton.type = "button";
        thumbnailButton.className = "productThumbnail";
        thumbnailButton.setAttribute("aria-label", `Show product photo ${index + 2}`);
        thumbnailButton.setAttribute("aria-pressed", "false");

        const thumbnailImage = document.createElement("img");
        thumbnailImage.src = image.src;
        thumbnailImage.alt = "";
        thumbnailButton.append(thumbnailImage);

        thumbnailButton.addEventListener("click", () => {
            dialogHero.src = image.src;
            dialogHero.alt = image.alt;
            productThumbnails.querySelectorAll(".productThumbnail").forEach((button) => {
                button.setAttribute("aria-pressed", String(button === thumbnailButton));
            });
        });

        productThumbnails.append(thumbnailButton);
    });

    productDialog.showModal();
}

document.querySelectorAll(".productTile").forEach((tile) => {
    tile.addEventListener("click", () => showProduct(tile.dataset.product));
});

closeDialogButton.addEventListener("click", () => productDialog.close());

productDialog.addEventListener("click", (event) => {
    if (event.target === productDialog) productDialog.close();
});
