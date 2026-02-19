import {Component} from '@angular/core';
import {NgForOf, NgIf} from "@angular/common";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgForOf, NgIf],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  currentYear = new Date().getFullYear();
  email: string = 'felipe@gmail.com';

  isOpen = false;

  navLinks: any[] = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Nosotros', href: '#nosotros' },
  ];


  services: Service[] = [
    {
      icon: 'icon-brain',
      title: 'Psiquiatría',
      subtitle: 'Consulta externa',
      description:
        'Evaluación, diagnóstico y tratamiento especializado de trastornos mentales con un enfoque integral y compasivo.',
      color: '#2a8fb5'
    },
    {
      icon: 'icon-stethoscope',
      title: 'Medicina General',
      subtitle: 'Consulta externa',
      description:
        'Atención médica primaria de calidad para el cuidado preventivo y tratamiento de enfermedades generales.',
      color: '#3db34a'
    },
    {
      icon: 'icon-heart-handshake',
      title: 'Psicología',
      subtitle: 'Consulta externa',
      description:
        'Terapia individual y grupal para promover el bienestar emocional y el desarrollo personal de nuestros pacientes.',
      color: '#e91e8a'
    },
    {
      icon: 'icon-dumbbell',
      title: 'Terapia Ocupacional',
      subtitle: 'Consulta externa',
      description:
        'Rehabilitación funcional orientada a recuperar la autonomía y mejorar la calidad de vida diaria.',
      color: '#f7941d'
    },
    {
      icon: 'icon-apple',
      title: 'Nutrición',
      subtitle: 'Consulta externa',
      description:
        'Planes nutricionales personalizados para apoyar la salud física y mental de cada paciente.',
      color: '#3db34a'
    },
    {
      icon: 'icon-syringe',
      title: 'Enfermería',
      subtitle: 'Atención integral',
      description:
        'Cuidado profesional de enfermería con calidez humana, acompañando cada etapa del tratamiento.',
      color: '#2a8fb5'
    },
    {
      icon: 'icon-pill',
      title: 'Farmacia',
      subtitle: 'Dispensación de medicamentos',
      description:
        'Servicio farmacéutico seguro con orientación profesional sobre el uso adecuado de medicamentos.',
      color: '#e91e8a'
    },
    {
      icon: 'icon-globe',
      title: 'Internacionalización',
      subtitle: 'Alcance global',
      description:
        'Conectamos con estándares internacionales para ofrecer la mejor calidad en servicios de salud.',
      color: '#f7941d'
    }
  ];

  sendMsj() {
    const msj = `Hola, buen día. Quisiera información sobre sus servicios y disponibilidad. Gracias.`;
    const numberWhatsApp = '3154744653';
    const url = `https://wa.me/${numberWhatsApp}?text=${encodeURIComponent(msj)}`;
    window.open(url, '_blank');
  }

  toggleMenu() {
    this.isOpen = !this.isOpen;
  }

  closeMenu() {
    this.isOpen = false;
  }

}

interface Service {
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  color: string;
}
