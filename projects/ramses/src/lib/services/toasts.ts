import { computed, Service, signal } from '@angular/core';
import { IToast } from '../components/toast/toast/toast';

@Service()
export class Toasts {
  private readonly allToasts = signal<IToast[]>([]);
  private readonly nextId = signal<number>(0);
  toasts = computed(() => this.allToasts());

  clearToasts(): void {
    this.allToasts.set([]);
  }

  createToast({...options}: IToast): void {
    this.allToasts.update(value => value.concat({id: this.nextId(), ...options}));
    this.nextId.update(value => value + 1);
  }

  createHttpErrorToast(httpCode: number): void {
    this.allToasts.update(value => value.concat({
      id: this.nextId(),
      title: "Erreur",
      icon: 'x-octagon-fill',
      message: this.generateMessageFromStatusCode(httpCode),
    }));
    this.nextId.update(value => value + 1);
  }

  closeToast(toastId: number): void {
    this.allToasts.update(list => list.filter(toast => toast.id !== toastId));
  }

  private generateMessageFromStatusCode(statusCode: number): string {
    let message: string = "Un problème est survenu";
    switch (statusCode) {
      case 401:
        message = "Authentifiez-vous pour accéder à cette ressource";
        break;
      case 403:
        message = "Vous n'avez pas l'autorisation d'accéder à cette ressource";
        break;
      case 404:
        message = "La ressource recherchée n'existe pas ou a été déplacée";
        break;
    }
    return message;
  }
}
