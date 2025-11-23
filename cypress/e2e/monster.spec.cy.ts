import { MonstersPage } from "../page-objects/Monsters.page"

describe('Monsters - creates and deletes a monster', () =>{
const page = new MonstersPage()

    it('creates a monster, validates its data and delete it', () =>{
        const name = 'Taylor Swift'
        const hp = '99' 
        const attack = '88'
        const defense = '77'
        const speed = '55'

        // access the application
        page.goto()

        // clicks on the first monster image
        page.cardByIndex(1).click()

        // fills the fiels
        page.cardName().find('input').clear().type(name)
        page.hp().find('input').clear().type(hp)
        page.attack().find('input').clear().type(attack)
        page.defense().find('input').clear().type(defense)
        page.speed().find('input').clear().type(speed)

        // clicks on the create button
        page.createBtn().click()

        // validate the monster was created correctly
        page.lastCard().within(() => {
            //name
            page.cardViewName().should('contain.text', name)
            //bars
            page.cardHp().should('have.attr', 'aria-valuenow', hp)
            page.cardAttack().should('have.attr', 'aria-valuenow', attack)
            page.cardDefense().should('have.attr', 'aria-valuenow', defense)
            page.cardSpeed().should('have.attr', 'aria-valuenow', speed)
        })

        // verify if delete button exists on the page and click on it
        page.deleteButton().should('be.visible').click()

        // validates the monster was really deleted from the application
        page.dynamicTitle().should('be.visible').and('contain.text', 'There are no monsters')
    })
})