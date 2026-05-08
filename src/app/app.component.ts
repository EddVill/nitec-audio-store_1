import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  searchQuery = '';
  cartCount = 2;
  favoriteCount = 5;
  userName = 'Ryman Alex';
  userAvatar = 'https://i.pravatar.cc/150?img=11';

  heroProduct = {
    title: 'Sequoia Inspiring Musico.',
    subtitle: 'Music is Classic',
    description: 'Making your dream music come true stay with Sequios Sounds!',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop'
  };

  colors = [
    { id: 1, name: 'Blue', hex: '#3b82f6' },
    { id: 2, name: 'Orange', hex: '#f97316' },
    { id: 3, name: 'Green', hex: '#22c55e' },
    { id: 4, name: 'Red', hex: '#ef4444' },
    { id: 5, name: 'Cyan', hex: '#06b6d4' }
  ];

  sidebarProducts = [
    {
      id: 1,
      name: 'New Gen X-Bud',
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop'
    },
    {
      id: 2,
      name: 'Light Grey Surface Headphone',
      image: 'https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?w=400&h=500&fit=crop',
      badge: 'Boosted with bass'
    }
  ];

  moreProducts = [
    { id: 3, name: 'Pro Headset', image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=200&h=200&fit=crop' },
    { id: 4, name: 'Wireless Buds', image: 'https://images.unsplash.com/photo-1572569028738-411a197b8367?w=200&h=200&fit=crop' },
    { id: 5, name: 'VR Audio', image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=200&h=200&fit=crop' }
  ];

  statsCard = {
    downloads: '5m+',
    label: 'Downloads',
    rating: 4.6,
    reviews: 'reviews',
    avatars: [
      'https://i.pravatar.cc/150?img=12',
      'https://i.pravatar.cc/150?img=33',
      'https://i.pravatar.cc/150?img=59'
    ]
  };

  popularProduct = {
    name: 'Listening Has Been Released',
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=300&fit=crop',
    rating: 4.7,
    isPopular: true
  };

  socialLinks = [
    { name: 'Twitter', icon: 'twitter' },
    { name: 'TikTok', icon: 'tiktok' },
    { name: 'Instagram', icon: 'instagram' },
    { name: 'LinkedIn', icon: 'linkedin' }
  ];

  selectedColor: { id: number; name: string; hex: string } | null = null;

  onSearch(): void {
    alert(`Buscando: ${this.searchQuery || 'todos los productos'}`);
  }

  onViewAllProducts(): void {
    alert('Explorando todos los productos...');
  }

  onColorSelect(color: { id: number; name: string; hex: string }): void {
    this.selectedColor = color;
  }

  onProductClick(product: { id: number; name: string; image: string }): void {
    alert(`Seleccionaste: ${product.name}`);
  }

  onAddToCart(): void {
    this.cartCount++;
    alert('Producto agregado al carrito');
  }

  onToggleFavorite(): void {
    this.favoriteCount++;
    alert('Agregado a favoritos');
  }

  onSocialClick(platform: string): void {
    alert(`Abriendo ${platform}...`);
  }
}