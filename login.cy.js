describe('test login PROD', () => {
    it('login dengan VALID email dan password ', () => {
      /* ==== Generated with Cypress Studio ==== */
      cy.visit('https://sap.satuinbox.com');
      cy.viewport(1920, 1080);
      cy.get('img').should('be.visible').click();
      cy.get('.text-2xl').should('be.visible').contains("Login");
      cy.get('.flex-col > :nth-child(1) > .font-medium').should('be.visible').contains("Email / Username");
      cy.get('#keyword').should('be.visible');
      cy.get(':nth-child(2) > .font-medium').should('be.visible').contains("Password");
      cy.get('#password').should('be.visible');
      cy.get('#keyword').type('goddummyprod');
      cy.get('#password').type('TongTji89');
      cy.get('.bg-primary').contains("Masuk").click();
      cy.get('body > main > main > section > div.sticky.top-0.z-50.flex.items-center.justify-between.border-b-\\[1px\\].bg-background.p-4 > div.text-xl.font-bold').contains('Dashboard');
      /* ==== End Cypress Studio ==== */
    })
    it('login dengan INVALID email dan password ', () => {
      /* ==== Generated with Cypress Studio ==== */
      cy.visit('https://sap.satuinbox.com');
      cy.viewport(1920, 1080);
      cy.get('img').should('be.visible').click();
      cy.get('.text-2xl').should('be.visible').contains("Login");
      cy.get('.flex-col > :nth-child(1) > .font-medium').should('be.visible').contains("Email / Username");
      cy.get('#keyword').should('be.visible');
      cy.get(':nth-child(2) > .font-medium').should('be.visible').contains("Password");
      cy.get('#password').should('be.visible');
      cy.get('#keyword').type('akunngasal');
      cy.get('#password').type('asalaja');
      cy.get('.bg-primary').contains("Masuk").click();
      cy.get('.text-red-500').should('be.visible');
      cy.get('.text-red-500').contains('Akun tidak ditemukan, periksa kembali email/username dan password Anda!');
      /* ==== End Cypress Studio ==== */
    })
  })