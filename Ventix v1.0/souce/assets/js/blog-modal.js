// Blog Modal Initialization and Data Population
$(document).ready(function() {
    $('#blogSingleModal').on('show.bs.modal', function (event) {
        var button = $(event.relatedTarget); // Button that triggered the modal
        
        // Extract info from data-* attributes
        var title = button.data('title');
        var date = button.data('date');
        var author = button.data('author');
        var likes = button.data('likes') || 0;
        var image = button.data('image');
        var content = button.data('content');

        // Update the modal's content
        var modal = $(this);
        modal.find('#b-modal-title').text(title);
        modal.find('#b-modal-date').html('<i class="fas fa-calendar"></i> ' + date);
        modal.find('#b-modal-author').html('<i class="fas fa-user"></i> ' + author);
        modal.find('#b-modal-likes-count').text(likes);
        modal.find('#b-modal-image').attr('src', image);
        modal.find('#b-modal-content').html('<p>' + content + '</p>');
    });

    // Like button functionality
    $('#b-modal-like').on('click', function(e) {
        e.preventDefault();
        var $btn = $(this);
        var $countSpan = $('#b-modal-likes-count');
        var currentLikes = parseInt($countSpan.text(), 10) || 0;
        
        if ($btn.hasClass('active')) {
            $btn.removeClass('active');
            $countSpan.text(currentLikes - 1);
        } else {
            $btn.addClass('active');
            $countSpan.text(currentLikes + 1);
        }
    });
});
