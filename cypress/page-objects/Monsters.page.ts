/// <reference types="cypress" />

export class MonstersPage{
    goto(){
        cy.visit("http://localhost:3000/")
    }
    cardByIndex(index: number){
        return cy.get(`[data-testid="monster-${index}"]`)
    }
    cardName(scope = cy){
        return scope.get('[data-testid="monster-name"]')
    }
    hp(scope = cy){
        return scope.get('[data-testid="hp-value"]')
    }
    attack(scope = cy){
        return scope.get('[data-testid="attack-value"]')
    }
    defense(scope = cy){
        return scope.get('[data-testid="defense-value"]')
    }
    speed(scope = cy){
        return scope.get('[data-testid="speed-value"]')
    }

    createBtn(){
        return cy.get('[data-testid="btn-create-monster"]')
    }

    monsterCards(){
return cy.get('[data-testid="monster-card"]')
    }

    lastCard(){
        return this.monsterCards().last()
    }

    cardViewName(scope = cy){
        return scope.get('[data-testid="card-monster-name"]')
    }

    cardHp(scope = cy){
        return scope.get('[data-testid="card-monster-hp"]')
    }

    cardAttack(scope = cy){
        return scope.get('[data-testid="card-monster-attack"]')
    }

    cardDefense(scope = cy){
        return scope.get('[data-testid="card-monster-defense"]')
    }

    cardSpeed(scope = cy){
        return scope.get('[data-testid="card-monster-speed"]')
    }

    deleteButton(scope = cy){
        return scope.get('[data-testid="btn-delete"]')
    }

    dynamicTitle(){
        return cy.get('[data-testid="dynamic-title"]')
    }
}