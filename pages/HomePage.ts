import { Page } from '@playwright/test';
 
export class HomePage {
 
    readonly page: Page;
 
    constructor(page: Page) {
        this.page = page;
    }
 
    async navigate() {
        await this.page.goto(
            'https://www.lambdatest.com/selenium-playground'
        );
    }
 
    async openSimpleFormDemo() {
        await this.page.getByText('Simple Form Demo').click();
    }
 
    async openDragAndDropSliders() {
        await this.page.getByText('Drag & Drop Sliders').click();
    }
 
    async openInputFormSubmit() {
        await this.page.getByText('Input Form Submit').click();
    }
}