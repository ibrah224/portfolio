import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar {
  open = false;
  links = [
    { label: 'Accueil', href: '#accueil' },
    { label: 'À propos', href: '#apropos' },
    { label: 'Projets', href: '#projets' },
    { label: 'Compétences', href: '#competences' },
    { label: 'Expérience', href: '#experience' },
    { label: 'Autres atouts', href: '#autres-competences' },
    { label: 'Contact', href: '#contact' },
  ];

  close() {
    this.open = false;
  }
}
