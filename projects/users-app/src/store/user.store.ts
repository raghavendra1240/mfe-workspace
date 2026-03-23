import { computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { addEntity, removeEntity, updateEntity, withEntities } from '@ngrx/signals/entities';

export interface UserState {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  gender: string;
}

export const initialUserState: UserState = {
  id: 0,
  firstName: '',
  lastName: '',
  email: '',
  gender: 'M',
};

export const userStore = signalStore(
  { providedIn: 'root' },
  withState(initialUserState),
  withEntities<UserState>(),
  withComputed((state) => ({
    totalUsersCount: computed(() => state.entities().length),
    totalUsers: computed(() => state.entities()),
  })),
  withMethods((store, router = inject(Router)) => ({
    addUser(user: UserState) {
      let modifiedUser = {
        ...user,
        id: store.entities().length + 1,
      };
      patchState(store, addEntity(modifiedUser));
      router.navigate(['/users']);
    },

    updateUser(id: number, user: UserState) {
      console.log(user);
      patchState(
        store,
        updateEntity({
          id,
          changes: user,
        }),
      );
      router.navigate(['/users']);
    },

    removeUser(id: number) {
      patchState(store, removeEntity(id));
    },
  })),
);
