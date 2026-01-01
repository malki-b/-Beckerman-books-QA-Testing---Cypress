describe("Shop Test - Cypress Version", () => {

    Cypress.on("uncaught:exception", () => {
        return false;
    });

    it("Add items and go to checkout", () => {

        cy.visit("https://beckerman.co.il/", { failOnStatusCode: false });

        const closePopup = () => {
            cy.get("body").then($body => {
                const popupBtn = $body.find("#PopupModal_CloseBtn");
                if (popupBtn.length) {
                    cy.wrap(popupBtn).click({ force: true });
                }

                const modal = $body.find(".modal.SB_PopupModal.in, #p487411Popup196");
                if (modal.length) {
                    const closeBtn = modal.find(".close, [data-dismiss='modal'], #PopupModal_CloseBtn");
                    if (closeBtn.length) {
                        cy.wrap(closeBtn.first()).click({ force: true });
                    } else {
                        cy.wrap(modal).invoke("css", "display", "none");
                    }
                }
            });
        };

        closePopup();

        const goToBookstore = () => {
            closePopup();
            cy.get("#LI_A_104574", { timeout: 10000 })
              .scrollIntoView()
              .click({ force: true });
        };

        const selectSubCategory = (id) => {
            closePopup();
            cy.get(`#${id}`, { timeout: 10000 })
              .scrollIntoView()
              .click({ force: true });
        };

        const selectFirstProductImage = () => {
            closePopup();
            cy.get(".clsCategoriesAsPictures_img", { timeout: 10000 })
              .first()
              .click({ force: true });
        };

       const addToBasket = (qty) => {

    closePopup();

    cy.get("[name='BtnAddToBasket']", { timeout: 10000 })
      .first()
      .scrollIntoView()
      .click({ force: true });

    cy.get("input[name='Count']", { timeout: 10000 })
      .first()           
      .clear({ force: true })
      .type(String(qty) + "{enter}");
};


      const clickLogo = () => {
    closePopup();
    cy.get("img[src='487411_104.jpg']", { timeout: 10000 })
      .first()              
      .scrollIntoView()
      .click({ force: true });
};

const goToBasket = () => {
    closePopup();
    cy.get("li.sf-ma-li.sf-MA-Shopping a[title='Cart']", { timeout: 10000 })
      .first()               
      .scrollIntoView()
      .click({ force: true });
};

        const checkout = () => {
            closePopup();
            cy.get("input.CssShoppingPage_btnBuyNow", { timeout: 10000 })
              .scrollIntoView()
              .click({ force: true });
        };

        // ----------- פריט ראשון -----------
        goToBookstore();
        selectSubCategory("LI_A_104581");
        selectFirstProductImage();
        addToBasket(2);
        clickLogo();
        closePopup();

        // ----------- פריט שני -----------
        goToBookstore();
        selectSubCategory("LI_A_104588");
        selectFirstProductImage();
        addToBasket(1);
        clickLogo();
        closePopup();

        // ----------- פריט שלישי -----------
        goToBookstore();
        selectSubCategory("LI_H_104592");
        cy.contains("a", "במותה נתנה לי את חיי").click({ force: true });
        addToBasket(1);
        clickLogo();
        closePopup();

        cy.screenshot("before_go_to_basket");

        goToBasket();
        checkout();

        cy.screenshot("after_checkout");

    });
});
