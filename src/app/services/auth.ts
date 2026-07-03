import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { User, RegisteredUser } from '../models/user';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'https://dummyjson.com';
  private storageKey = 'currentUser';
  private isBrowser: boolean;
  private currentUser: User | null = null;
  private registeredUsersKey = 'registeredUsers';

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) platformId: Object,
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
    this.currentUser = this.loadFromStorage();
  }

  private loadRegisteredUsers(): RegisteredUser[] {
    if (!this.isBrowser) return []
    const data = localStorage.getItem(this.registeredUsersKey);
    return data ? JSON.parse(data) : []
  }

  private saveRegisteredUsers(user: RegisteredUser[]) {
    if (!this.isBrowser) return;
    localStorage.setItem(this.registeredUsersKey, JSON.stringify(user));
  }

  private loadFromStorage(): User | null {
    if (!this.isBrowser) return null;
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : null;
  }

  private saveToStorage(user: User) {
    if (!this.isBrowser) return;
    localStorage.setItem(this.storageKey, JSON.stringify(user));
  }

  login(username: string, password: string) {
    const registeredUsers = this.loadRegisteredUsers();
    const localUser = registeredUsers
      .find((u) => u.username === username && u.password === password);

    if (localUser) {
      const user: User = {
        id: localUser.id,
        username: localUser.username,
        email: localUser.email,
        firstName: localUser.firstName,
        lastName: localUser.lastName,
        image: 'https://dummyjson.com/icon/' + localUser.username + '/128',
        accessToken: 'fake-token-' + Date.now(),
      };
      return of(user)
    }
    return this.http.post<User>(`${this.apiUrl}/auth/login`, { username, password });
  }

  setCurrentUser(user: User) {
    this.currentUser = user;
    this.saveToStorage(user);
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  isLoggedIn(): boolean {
    return this.currentUser !== null;
  }

  logout() {
    this.currentUser = null;
    if (this.isBrowser) {
      localStorage.removeItem(this.storageKey);
    }
  }

  register(
    firstName: string,
    lastName: string,
    email: string,
    username: string,
    password: string,
  ): User | null {
    const registeredUsers = this.loadRegisteredUsers();

    const alreadyExist = registeredUsers
      .some((u) => u.username === username)
    if (alreadyExist) {
      return null
    }

    const newRegisteredUser: RegisteredUser = {
      id: Date.now(),
      username,
      password,
      email,
      firstName,
      lastName,
    }

    registeredUsers.push(newRegisteredUser);
    this.saveRegisteredUsers(registeredUsers);

    const newUser: User = {
      id: newRegisteredUser.id,
      username,
      email,
      firstName,
      lastName,
      image: 'https://dummyjson.com/icon/' + username + '/128',
      accessToken: 'fake-token-' + Date.now(),
    };

    this.setCurrentUser(newUser);
    return newUser;
  }
}
