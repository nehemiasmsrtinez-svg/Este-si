    function selectPlan(planName) {
      const select = document.getElementById('plan');
      const map = {
        'Plan Básico':    'basico',
        'Plan Gamer':     'gamer',
        'Plan Ilimitado': 'ilimitado'
      };
      if (map[planName]) select.value = map[planName];
      document.getElementById('registro').scrollIntoView({ behavior: 'smooth' });
    }

    function enviarFormulario() {
      const nombre   = document.getElementById('nombre').value.trim();
      const correo   = document.getElementById('correo').value.trim();
      const telefono = document.getElementById('telefono').value.trim();
      const plan     = document.getElementById('plan').value;

      if (!nombre || !correo || !telefono || !plan) {
        alert('Por favor completa los campos obligatorios: Nombre, Correo, Teléfono y Superpack.');
        return;
      }

      alert(`Registro exitoso, ${nombre}!\n\nUn asesor de TELE IX.CO GT se pondrá en contacto contigo al correo ${correo} en las próximas 24 horas.\n\nBienvenido/a a la mejor red de Guatemala. Llama al 1111-1111 si necesitas asistencia inmediata.`);

      ['nombre','dpi','correo','telefono','mensaje'].forEach(id => {
        document.getElementById(id).value = '';
      });
      document.getElementById('plan').value = '';
    }
