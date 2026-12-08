document.addEventListener("DOMContentLoaded", function () {
  var sidebar = document.getElementById("sidebar");
  var menuToggle = document.getElementById("menuToggle");
  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", function () {
      sidebar.classList.toggle("open");
    });
    document.addEventListener("click", function (event) {
      if (window.innerWidth <= 860 && sidebar.classList.contains("open") &&
          !sidebar.contains(event.target) && !menuToggle.contains(event.target)) {
        sidebar.classList.remove("open");
      }
    });
  }

  var publicToggle = document.getElementById("publicMenuToggle");
  var publicLinks = document.getElementById("publicLinks");
  if (publicToggle && publicLinks) {
    publicToggle.addEventListener("click", function () {
      publicLinks.classList.toggle("open");
    });
  }

  document.querySelectorAll("[data-ai-form]").forEach(function (form) {
    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      var button = form.querySelector('button[type="submit"]');
      var result = document.getElementById(form.dataset.result);
      var originalText = button.innerHTML;
      var payload = {};
      new FormData(form).forEach(function (value, key) { payload[key] = value; });
      button.disabled = true;
      button.innerHTML = '<span class="loading-spinner"></span> Creating your draft...';
      result.innerHTML = '<div class="result-loading"><span class="loading-spinner"></span><b>Putting a few ideas together...</b><small>This usually takes a moment.</small></div>';
      try {
        var response = await fetch(form.dataset.endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-CSRF-Token": document.querySelector('meta[name="csrf-token"]').content
          },
          body: JSON.stringify(payload)
        });
        var data = await response.json();
        if (!response.ok) throw new Error(data.error || "We couldn't create that draft. Please try again.");
        renderAiResult(result, data, form.dataset.endpoint.indexOf("/api/offer") !== -1);
      } catch (error) {
        result.replaceChildren();
        var errorBox = document.createElement("div");
        errorBox.className = "inline-error";
        errorBox.textContent = error.message || "Something went wrong. Please try again.";
        result.appendChild(errorBox);
      } finally {
        button.disabled = false;
        button.innerHTML = originalText;
      }
    });
  });

  document.addEventListener("click", async function (event) {
    var copyButton = event.target.closest("[data-copy-target]");
    if (!copyButton) return;
    var source = document.getElementById(copyButton.dataset.copyTarget);
    if (!source) return;
    try {
      await navigator.clipboard.writeText(source.textContent);
      copyButton.textContent = "Copied!";
      window.setTimeout(function () { copyButton.textContent = "Copy"; }, 1600);
    } catch (_error) {
      copyButton.textContent = "Select text to copy";
      window.setTimeout(function () { copyButton.textContent = "Copy"; }, 2000);
    }
  });

  document.querySelectorAll(".flash").forEach(function (flash) {
    window.setTimeout(function () {
      flash.classList.add("flash-hide");
      window.setTimeout(function () { flash.remove(); }, 350);
    }, 5500);
  });
});

function renderAiResult(container, data, isOffer) {
  container.replaceChildren();
  var top = document.createElement("div");
  top.className = "result-topline";
  var title = document.createElement("div");
  title.innerHTML = '<span class="result-success-mark">✦</span><div><h2>Your draft is ready</h2><p>Give it a read and make it your own.</p></div>';
  var copy = document.createElement("button");
  copy.type = "button";
  copy.className = "button button-light button-small";
  copy.dataset.copyTarget = "generatedText";
  copy.textContent = "Copy";
  top.append(title, copy);
  container.appendChild(top);

  var mode = document.createElement("div");
  mode.className = data.mode === "demo" ? "mode-notice demo-mode" : "mode-notice";
  mode.textContent = data.notice || (data.mode === "demo" ? "Demo mode — this is a sample draft, not a Gemini-generated response." : "Generated with Gemini — review and edit before publishing.");
  container.appendChild(mode);

  var text = document.createElement("div");
  text.id = "generatedText";
  text.className = "generated-text";
  text.textContent = data.text;
  container.appendChild(text);

  if (isOffer && data.campaign_id) {
    var approval = document.createElement("form");
    approval.className = "review-action";
    approval.method = "post";
    approval.action = "/campaigns/" + encodeURIComponent(data.campaign_id) + "/review";
    var csrf = document.createElement("input");
    csrf.type = "hidden";
    csrf.name = "csrf_token";
    csrf.value = document.querySelector('meta[name="csrf-token"]').content;
    var review = document.createElement("button");
    review.type = "submit";
    review.className = "button button-light";
    review.textContent = "Mark as reviewed";
    approval.append(csrf, review);
    container.appendChild(approval);
    var disclaimer = document.createElement("p");
    disclaimer.className = "result-disclaimer";
    disclaimer.textContent = "This only marks your draft as reviewed. It does not apply or publish any discount.";
    container.appendChild(disclaimer);
  }
}
