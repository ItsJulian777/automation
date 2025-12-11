describe('product add', () => {
    it('Test case 2', () => {
        cy.visit('https://automationexercise.com');

        cy.get('a[href="/products"]').click();

          cy.contains('.productinfo', 'Blue Top')
            .scrollIntoView()
            .trigger('mouseenter');

        cy.wait(1000);
        
        cy.contains('.productinfo', 'Blue Top')
            .find('.add-to-cart')
            .click();

    });
});
