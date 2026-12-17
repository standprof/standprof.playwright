import { World, setWorldConstructor } from '@cucumber/cucumber';
import type { IWorldOptions } from '@cucumber/cucumber';
import type { BrowserContext, Page } from '@playwright/test';
import type { HomePage } from '../../pages/home-page';

export interface ICustomWorld extends World {
  context?: BrowserContext;
  page?: Page;
  homePage?: HomePage;
}

export class CustomWorld extends World implements ICustomWorld {
  constructor(options: IWorldOptions) {
    super(options);
  }
}

setWorldConstructor(CustomWorld);
