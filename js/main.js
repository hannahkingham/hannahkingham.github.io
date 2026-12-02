/* =====================================================================
   main.js — small bits of interactivity.

   You shouldn't need to edit this file to add content. It does two
   things on the Cabinet of Curiosities page:
     1. Opens a pop-up with an item's full details when you click it.
     2. Makes the filter buttons (All / Quotes / Photographs ...) work.
   On the other pages it simply does nothing.
   ===================================================================== */

// Wait until the page has finished loading before running anything.
document.addEventListener('DOMContentLoaded', function () {

    /* ---------- 1. Pop-up for cabinet items ---------- */

    const dialog = document.querySelector('.item-dialog');   // the pop-up box
    const items  = document.querySelectorAll('.item');        // every card

    if (dialog) {
        const content = dialog.querySelector('.dialog-content');

        // Copy a card's hidden ".details" into the pop-up and show it.
        function openItem(item) {
            const details = item.querySelector('.details');
            content.innerHTML = details ? details.innerHTML : '';
            dialog.showModal();
        }

        items.forEach(function (item) {
            // Open on mouse click / tap
            item.addEventListener('click', function () {
                openItem(item);
            });
            // Also open with the Enter or Space key (for keyboard users)
            item.addEventListener('keydown', function (event) {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    openItem(item);
                }
            });
        });

        // Close when the × button is clicked
        dialog.querySelector('.close').addEventListener('click', function () {
            dialog.close();
        });

        // Close when clicking on the dark area outside the pop-up
        dialog.addEventListener('click', function (event) {
            if (event.target === dialog) {
                dialog.close();
            }
        });
        // (Pressing the Escape key also closes it — browsers do that for free.)
    }


    /* ---------- 2. Filter buttons ---------- */

    const filterButtons = document.querySelectorAll('.filters .button');

    filterButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            // Which type was clicked? e.g. "quote", "photo" or "all"
            const chosen = button.dataset.filter;

            // Highlight the clicked button, un-highlight the others
            filterButtons.forEach(function (b) { b.classList.remove('active'); });
            button.classList.add('active');

            // Show items that match, hide the rest
            items.forEach(function (item) {
                const matches = (chosen === 'all' || item.dataset.type === chosen);
                item.hidden = !matches;
            });
        });
    });
});
