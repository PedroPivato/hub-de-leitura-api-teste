import { faker } from '@faker-js/faker';
let token

beforeEach(() => {
    cy.geraToken('admin@biblioteca.com', "admin123").then(tkn => {
        token = tkn
    })
});

describe('GET = Teste de API - Gestão de usuários', () => {

    it('Deve listar usuários com sucesso', () => {
        cy.api({
            method: 'GET',
            url: 'users',
            headers: { 'Authorization': token }
        }).should(response => {
            expect(response.status).to.equal(200)
            expect(response.body.users).to.be.an('array')
        })
    });

    it('Deve validar propriedades de um usuário', () => {
        cy.api({
            method: 'GET',
            url: 'users',
            headers: { 'Authorization': token }
        }).should(response => {
            expect(response.status).to.equal(200)
            expect(response.body.users[0]).to.have.property('id')
            expect(response.body.users[0]).to.have.property('name')
            expect(response.body.users[0]).to.have.property('email')
        })
    });

    it('Deve listar um usuário com sucesso buscando por id', () => {
        cy.api({
            method: 'GET',
            url: 'users/2',
            headers: { 'Authorization': token }
        }).should(response => {
            expect(response.status).to.equal(200)
            expect(response.body).to.have.property('id')
            expect(response.body).to.have.property('name')
            expect(response.body).to.have.property('email')

        })
    });

    it('Deve listar usuário com sucesso usando filtro', () => {
        cy.api({
            method: 'GET',
            url: 'users',
            headers: { 'Authorization': token },
            qs: {
                page: 1,
                limit: 20,
                search: 'Usuário'
            }
        }).should(response => {
            expect(response.status).to.equal(200)

        })

    });
});

describe('POST - Teste de API - Gestão de usuários', () => {
    it('Deve cadastrar um usuário com sucesso', () => {
        //let email = `pedro${Date.now()}@.email.com`
        cy.api({
            method: 'POST',
            url: 'users',
            body: {
                "name": "Pedro Santos",
                "email": faker.internet.email(),
                "password": faker.internet.password(),
            },
        }).should(response => {
            expect(response.status).to.equal(201)
            expect(response.body.message).to.equal('Usuário criado com sucesso.')
        })
    });

    it('Deve validar um usuário cadastrado com email inválido', () => {
        cy.api({
            method: 'POST',
            url: 'users',
            body: {
                "name": "Pedro Santos",
                "email": "pedro4email.com",
                "password": "senha123",
            },
            failOnStatusCode: false
        }).should(response => {
            expect(response.status).to.equal(400)
            expect(response.body.message).to.equal('Formato de email inválido.')
        })
    });
});

describe('PUT - Teste de API - Gestão de usuários', () => {

    it('Deve atualizar um usuário com sucesso', () => {
        cy.api({
            method: 'PUT',
            url: 'users/10 ',
            headers: { 'Authorization': token },
            body: {
                name: "Pedro Santos Alterado",
                email: "alterado@yahoo.com",
                password: "novasenha"
            }
        }).should(response => {
            expect(response.status).to.equal(200)
            expect(response.body.message).to.equal('Usuário atualizado com sucesso.')
        })
    });

    it('Deve atualizar usuário com sucesso de forma dinâmica', () => {
        cy.cadastrarUsuario('Pedro Santos', faker.internet.email(), 'senha123').then(userId => {
            cy.api({
                method: 'PUT',
                url: 'users/' + userId,
                headers: { 'Authorization': token },
                body: {
                    name: "Pedro Santos Alterado",
                    email: faker.internet.email(),
                    password: "novasenha"
                }
            }).should(response => {
                expect(response.status).to.equal(200)
                expect(response.body.message).to.equal('Usuário atualizado com sucesso.')
            })
        })
    });

});

describe('DELETE - Teste de API - Gestão de usuários', () => {

    it.skip('Deve excluir usuário com sucesso', () => {
        cy.api({
            method: 'DELETE',
            url: 'users/32',
            headers: {'Authorization': token},
        }).should(response =>{
            expect(response.status).to.equal(200)
            expect(response.body.message).to.equal('Usuário removido com sucesso.')
        })
        
    });

    it('Deve excluir usuário com sucesso de forma dinâmica', () => {
        cy.cadastrarUsuario(faker.internet.username(), faker.internet.email(), faker.internet.password()).then(userId => {
            cy.api({
                method: 'DELETE',
                url: `users/${userId}`,
                headers: {'Authorization': token},
            }).should(response => {
                expect(response.status).to.equal(200)
                expect(response.body.message).to.equal('Usuário removido com sucesso.')
            })
        })
    });
    
});