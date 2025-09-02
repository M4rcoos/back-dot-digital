# 📌 Requisitos:

1[x] Deve ser possível criar, atualizar e excluir um curso. O curso deve possuir título,
descrição, temas (inovação, tecnologia, marketing, empreendedorismo, agro) e
URL de imagem ;
2[x] Deve ser possível criar, atualizar e EXCLUIR UMA TURMA PARA UM CURSO. Um curso
pode ter múltiplas turmas. A turma deve possuir título, descrição, quantidade de
vagas, status (disponível, encerrado), data de início e data de fim;
3[x] Deve ser possível criar e excluir um usuário. O usuário deve possuir nome e email.

# 📌 Checklist de Casos de Uso

- [x] Deve ser possível criar um curso e criar turmas para esse curso; [POST]/courses
- [x] Cursos com turmas disponíveis devem ser listadas em um endpoint para visualização e deve possuir os seguintes filtros: filtro por título e filtro por temas; [GET]/courses
- [x] Deve ser possível matricular um usuário em uma turma disponível;
- [x] Não deve permitir matricular um usuário em turmas encerradas ou fora da data
      de início e fim
- [x] Verificar se curso existe
- [x] Deve ser possível listar todos os cursos que um usuário está matriculado
- [x] Um usuário não deve conseguir se matricular em mais de uma turma para o
      mesmo curso
- [x] Documentar os endpoints da API;
- [x] Utilizar Docker para configurar o ambiente;
- [ ] Testes automatizados;
