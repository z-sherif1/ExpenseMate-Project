// Fills the "Add Transaction" form from a receipt photo (POST to receipt_scan).
(function () {
    var box = document.getElementById('receiptScan');
    if (!box) return;

    var fileInput = document.getElementById('receiptFile');
    var button = document.getElementById('receiptScanBtn');
    var status = document.getElementById('receiptScanStatus');
    var MAX_BYTES = 5 * 1024 * 1024;

    function getCsrf() {
        var el = document.querySelector('input[name=csrfmiddlewaretoken]');
        return el ? el.value : '';
    }

    function setStatus(text, kind) {
        status.textContent = text;
        status.className = 'receipt-scan-status ' + (kind || '');
    }

    function setField(id, value) {
        var el = document.getElementById(id);
        if (el && value !== null && value !== undefined) el.value = value;
    }

    button.addEventListener('click', function () {
        var file = fileInput.files[0];
        if (!file) return setStatus('Choose a receipt photo first.', 'error');
        if (file.size > MAX_BYTES) return setStatus('Image is larger than 5 MB.', 'error');

        var data = new FormData();
        data.append('receipt', file);
        button.disabled = true;
        setStatus('Reading receipt...', '');

        fetch(box.dataset.url, {
            method: 'POST',
            headers: { 'X-CSRFToken': getCsrf() },
            body: data
        })
            .then(function (res) {
                return res.json().then(function (body) { return { ok: res.ok, body: body }; });
            })
            .then(function (r) {
                if (!r.ok) return setStatus(r.body.error || 'Scan failed.', 'error');
                var d = r.body;
                setField('id_amount', d.amount);
                setField('id_date', d.date);
                setField('id_category', d.category_id);
                var note = d.merchant ? 'Receipt: ' + d.merchant : null;
                var desc = document.getElementById('id_description');
                if (desc && note && !desc.value) desc.value = note;
                setStatus('Done. Check the fields below, then save.', 'ok');
            })
            .catch(function () { setStatus('Network error, try again.', 'error'); })
            .then(function () { button.disabled = false; });
    });
})();
