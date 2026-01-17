// Archivo principal para scripts JS

// Variables simuladas para usuario, saldo y transacciones
defaultUser = { user: 'usuario', pass: '1234' };
let saldo = Number(localStorage.getItem('saldo')) || 0;
let transacciones = JSON.parse(localStorage.getItem('transacciones') || '[]');
let contactos = JSON.parse(localStorage.getItem('contactos') || '[]');

// Login
$(function() {
  $('#loginForm').on('submit', function(e) {
    e.preventDefault();
    const user = $('#user').val();
    const pass = $('#pass').val();
    if (user === defaultUser.user && pass === defaultUser.pass) {
      $('#loginMsg').text('Ingreso exitoso. Redirigiendo...').addClass('text-success');
      setTimeout(() => window.location.href = 'menu.html', 1000);
    } else {
      $('#loginMsg').text('Credenciales incorrectas').addClass('text-danger');
    }
  });

  // Mostrar saldo en menú
  if ($('#saldo').length) {
    $('#saldo').text(`$${saldo}`);
  }

  // Depósito
  $('#depositForm').on('submit', function(e) {
    e.preventDefault();
    const monto = Number($('#amount').val());
    if (monto > 0) {
      saldo += monto;
      localStorage.setItem('saldo', saldo);
      transacciones.push({ fecha: new Date().toISOString().slice(0,10), tipo: 'Depósito', monto: monto });
      localStorage.setItem('transacciones', JSON.stringify(transacciones));
      $('#depositMsg').text('Depósito realizado').addClass('text-success');
      setTimeout(() => window.location.href = 'menu.html', 1000);
    } else {
      $('#depositMsg').text('Ingrese un monto válido').addClass('text-danger');
    }
  });

  // Enviar dinero
  $('#sendForm').on('submit', function(e) {
    e.preventDefault();
    const contacto = $('#contact').val();
    const monto = Number($('#amount').val());
    if (contacto && monto > 0 && monto <= saldo) {
      saldo -= monto;
      localStorage.setItem('saldo', saldo);
      transacciones.push({ fecha: new Date().toISOString().slice(0,10), tipo: 'Envío', monto: -monto });
      localStorage.setItem('transacciones', JSON.stringify(transacciones));
      if (!contactos.includes(contacto)) {
        contactos.push(contacto);
        localStorage.setItem('contactos', JSON.stringify(contactos));
      }
      $('#sendMsg').text('Envío realizado').addClass('text-success');
      setTimeout(() => window.location.href = 'menu.html', 1000);
    } else {
      $('#sendMsg').text('Datos inválidos o saldo insuficiente').addClass('text-danger');
    }
  });

  // Autocompletar contactos en enviar dinero
  if ($('#contact').length && contactos.length) {
    $('#contact').autocomplete({ source: contactos });
  }

  // Mostrar transacciones
  if ($('#transactionsBody').length) {
    $('#transactionsBody').empty();
    transacciones.slice(-10).reverse().forEach(t => {
      $('#transactionsBody').append(`<tr><td>${t.fecha}</td><td>${t.tipo}</td><td>${t.monto > 0 ? '$'+t.monto : '-$'+Math.abs(t.monto)}</td></tr>`);
    });
  }

  // Efectos visuales simples
  $('.card').hide().fadeIn(800);
});
