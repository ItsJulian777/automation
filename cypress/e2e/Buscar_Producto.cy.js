describe('Find product', () => {
    it('Test case 5', () => {
        cy.visit('https://automationexercise.com');

        cy.get('a[href="/products"]').click();

        cy.get('input#search_product').type('blue top');

        cy.get('i.fa-search').click();

        cy.contains('.productinfo', 'Blue Top')
            .scrollIntoView()
            .trigger('mouseenter');

        cy.get('div.overlay-content p').should('contain.text', 'Blue Top');
    });
});
