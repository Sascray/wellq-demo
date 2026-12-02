/* WellQ · interacciones compartidas */
(function () {
  'use strict';

  const WQ = window.WellQ;
  if (!WQ) return;

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  let toastStack = null;
  function ensureToastStack() {
    if (!toastStack) {
      toastStack = document.createElement('div');
      toastStack.className = 'toast-stack';
      toastStack.setAttribute('role', 'status');
      toastStack.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastStack);
    }
    return toastStack;
  }

  function toast(message, type) {
    const stack = ensureToastStack();
    const tone = type || 'success';
    const iconName = tone === 'warn' ? 'alert' : tone === 'info' ? 'sparkles' : 'check';
    const el = document.createElement('div');
    el.className = 'toast toast-' + tone;
    el.innerHTML =
      '<span class="toast-icon">' + WQ.icon(iconName, 18) + '</span>' +
      '<span class="toast-message">' + escapeHtml(message) + '</span>' +
      '<button class="toast-close" aria-label="Cerrar notificación">' + WQ.icon('x', 15) + '</button>';
    stack.appendChild(el);
    const remove = function () {
      el.classList.add('is-leaving');
      window.setTimeout(function () { el.remove(); }, 220);
    };
    el.querySelector('.toast-close').addEventListener('click', remove);
    window.setTimeout(remove, 4200);
  }

  let modalRoot = null;
  function ensureModalRoot() {
    if (!modalRoot) {
      modalRoot = document.createElement('div');
      modalRoot.className = 'modal-backdrop';
      modalRoot.id = 'wellq-modal';
      modalRoot.innerHTML = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"></div>';
      document.body.appendChild(modalRoot);
      modalRoot.addEventListener('click', function (event) {
        if (event.target === modalRoot) closeModal();
      });
      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && modalRoot.classList.contains('open')) closeModal();
      });
    }
    return modalRoot;
  }

  function openModal(options) {
    const root = ensureModalRoot();
    const modal = root.querySelector('.modal');
    modal.innerHTML =
      '<div class="modal-head">' +
        '<div><h2 id="modal-title">' + escapeHtml(options.title || '') + '</h2>' +
        (options.subtitle ? '<p>' + escapeHtml(options.subtitle) + '</p>' : '') + '</div>' +
        '<button class="icon-btn modal-close" aria-label="Cerrar">' + WQ.icon('x', 18) + '</button>' +
      '</div>' +
      '<div class="modal-body">' + (options.body || '') + '</div>' +
      (options.footer ? '<div class="modal-footer">' + options.footer + '</div>' : '');
    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    root.classList.add('open');
    document.body.classList.add('has-modal');
    const focusTarget = modal.querySelector('button, a, input, select, textarea');
    if (focusTarget) focusTarget.focus();
    return modal;
  }

  function closeModal() {
    if (!modalRoot) return;
    modalRoot.classList.remove('open');
    document.body.classList.remove('has-modal');
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function animateCounter(el) {
    const target = Number(el.getAttribute('data-count'));
    if (!Number.isFinite(target)) return;
    const duration = 900;
    const start = performance.now();
    const format = el.getAttribute('data-count-format');
    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(target * eased);
      el.textContent = format === 'number' ? WQ.formatNumber(value) : String(value);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function initShell() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.querySelector('.mobile-overlay');
    const toggle = document.querySelector('[data-sidebar-toggle]');

    function openSidebar() {
      if (!sidebar) return;
      sidebar.classList.add('open');
      if (overlay) overlay.classList.add('open');
      document.body.classList.add('sidebar-open');
    }
    function closeSidebar() {
      if (!sidebar) return;
      sidebar.classList.remove('open');
      if (overlay) overlay.classList.remove('open');
      document.body.classList.remove('sidebar-open');
    }
    if (toggle) toggle.addEventListener('click', function () {
      if (sidebar.classList.contains('open')) closeSidebar();
      else openSidebar();
    });
    if (overlay) overlay.addEventListener('click', closeSidebar);
    document.querySelectorAll('.sidebar .nav-link, .sidebar [data-close-sidebar]').forEach(function (el) {
      el.addEventListener('click', closeSidebar);
    });
    window.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeSidebar();
    });

    document.querySelectorAll('[data-dropdown-toggle]').forEach(function (button) {
      button.addEventListener('click', function (event) {
        event.stopPropagation();
        const dropdown = button.closest('.dropdown');
        const wasOpen = dropdown.classList.contains('open');
        document.querySelectorAll('.dropdown.open').forEach(function (d) { d.classList.remove('open'); });
        if (!wasOpen) dropdown.classList.add('open');
        button.setAttribute('aria-expanded', String(!wasOpen));
      });
    });
    document.addEventListener('click', function (event) {
      document.querySelectorAll('.dropdown.open').forEach(function (dropdown) {
        if (!dropdown.contains(event.target)) {
          dropdown.classList.remove('open');
          const toggle = dropdown.querySelector('[data-dropdown-toggle]');
          if (toggle) toggle.setAttribute('aria-expanded', 'false');
        }
      });
    });

    document.querySelectorAll('[data-count]').forEach(animateCounter);

    document.querySelectorAll('[data-today]').forEach(function (el) {
      const now = new Date();
      const formatted = now.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
      el.textContent = formatted.charAt(0).toUpperCase() + formatted.slice(1);
    });

    document.querySelectorAll('[data-toast]').forEach(function (el) {
      el.addEventListener('click', function (event) {
        if (el.tagName === 'A') event.preventDefault();
        toast(el.getAttribute('data-toast'), el.getAttribute('data-toast-type') || 'success');
      });
    });

    const search = document.querySelector('[data-global-search]');
    if (search) {
      document.addEventListener('keydown', function (event) {
        if (event.key === '/' && document.activeElement !== search) {
          event.preventDefault();
          search.focus();
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initShell);
  } else {
    initShell();
  }

  WQ.ui = {
    toast: toast,
    openModal: openModal,
    closeModal: closeModal,
    downloadFile: downloadFile,
    escapeHtml: escapeHtml,
    initShell: initShell
  };
}());
