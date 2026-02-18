(() => {
  const modal = document.getElementById("login-modal");
  const loginBtn = document.getElementById("loginBtn");
  const loginBtn2 = document.getElementById("loginBtn2");
  const closeEls = modal ? modal.querySelectorAll("[data-close='true']") : [];
  const form = document.getElementById("loginForm");

  function openModalWithConfirm() {
    const ok = confirm("Viltu opna innskráningu?");
    if (!ok) return;
    modal.hidden = false;
    const firstInput = modal.querySelector("input");
    if (firstInput) firstInput.focus();
  }

  function closeModal() {
    modal.hidden = true;
  }

  if (loginBtn) {
    loginBtn.addEventListener("click", (e) => {
      e.preventDefault();
      openModalWithConfirm();
    });
  }

  if (loginBtn2) {
    loginBtn2.addEventListener("click", (e) => {
      e.preventDefault();
      openModalWithConfirm();
    });
  }

  closeEls.forEach((el) => el.addEventListener("click", closeModal));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
  });

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      window.location.href = "admin.html";
    });
  }
})();
