// Project Modal Initialization and Data Population
$(document).ready(function() {
    $('#projectSingleModal').on('show.bs.modal', function (event) {
        var button = $(event.relatedTarget); // Button that triggered the modal
        
        // Extract info from data-* attributes
        var title = button.data('title');
        var category = button.data('category');
        var image = button.data('image');
        var desc = button.data('desc');
        var tech = button.data('tech'); // Comma separated string
        var live = button.data('live');
        var github = button.data('github');

        // Update the modal's content
        var modal = $(this);
        modal.find('#p-modal-title-top').text(title);
        modal.find('#p-modal-title').text(title);
        modal.find('#p-modal-category').text(category);
        modal.find('#p-modal-image').attr('src', image);
        modal.find('#p-modal-desc').text(desc);
        
        // Handle tech tags
        var techContainer = modal.find('#p-modal-tech');
        techContainer.empty();
        if (tech) {
            var tags = tech.split(',');
            tags.forEach(function(tag) {
                techContainer.append('<span class="tech-tag">' + tag.trim() + '</span>');
            });
        }

        // Update links
        var liveBtn = modal.find('#p-modal-live');
        var githubBtn = modal.find('#p-modal-github');

        if (live && live !== '#') {
            liveBtn.attr('href', live).show();
        } else {
            liveBtn.hide();
        }

        if (github && github !== '#') {
            githubBtn.attr('href', github).show();
        } else {
            githubBtn.hide();
        }
    });
});
