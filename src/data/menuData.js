
const menuData = {
  restaurante: {
    nome: 'Bendita & Marmitaria',
    descricao: 'Culinária brasileira com toque especial',
    telefone: '(62) 99358-4949',
    endereco: 'Atendimento exclusivo por delivery',
    horario: 'Segunda a Domingo: 10:30h às 14:00h',
  },
  categorias: [
    {
      id: 1,
      nome: 'Segunda-feira',
      itens: [
        {
          id: 101,
          nome: 'Prato do dia',
          descricao: 'Arroz, feijão, Frango grelhado, Purê de batata e  Salada simples',
          preco: 20.00,
          imagem: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=100&h=100&fit=crop&q=80&fm=webp'
        },
        {
          id: 102,
          nome: 'Marmita Fitness ',
          descricao: 'Arroz, frango grelhado, legumes no vapor',
          preco: 20.00,
          imagem: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=200&h=200&fit=crop&q=70&fm=webp',
        },
      ]
    },
    {
      id: 2,
      nome: 'Terça-feira',
      itens: [

        {
          id: 201,
          nome: 'Prato do dia',
          descricao: 'Arroz, feijão, bife acebolado, macarronada e  vinagrete',
          preco: 20.00,
          imagem: 'risoto-camarao.jpg'
        },
        {
          id: 202,
          nome: 'Marmita fitness',
          descricao: 'Arroz, carne moida magra, legumes refogados',
          preco: 20.00,
          imagem: 'salmao.jpg'
        },

      ]
    },
    {
      id: 3,
      nome: 'Quarta-feira',
      itens: [

        {
          id: 301,
          nome: 'Prato do dia',
          descricao: 'Arroz, feijão, carne de panela, Macarrão alho e óleo e  salada ',
          preco: 20.00,
          imagem: 'risoto-camarao.jpg'
        },
        {
          id: 302,
          nome: 'Marmita fitness',
          descricao: 'Arroz, frango desfiado, legumes e ovos cozidos',
          preco: 20.00,
          imagem: 'salmao.jpg'
        },

      ]
    },
    {
      id: 4,
      nome: 'Quinta-feira',
      itens: [

        {
          id: 401,
          nome: 'Prato do dia',
          descricao: 'Arroz, feijão, costela suína, mandioca cozida e  couve rofogada ',
          preco: 20.00,
          imagem: 'risoto-camarao.jpg'
        },
        {
          id: 402,
          nome: 'Marmita fitness',
          descricao: 'Arroz, peixe grelhado e legumes no vapor',
          preco: 20.00,
          imagem: 'salmao.jpg'
        },
      ]
    },
    {
      id: 5,
      nome: 'Sexta-feira',
      itens: [

        {
          id: 501,
          nome: 'Prato do dia',
          descricao: 'Arroz, frango à parmegiana, pure de batata ',
          preco: 22.00,
          imagem: 'risoto-camarao.jpg'
        },
        {
          id: 502,
          nome: 'Marmita fitness',
          descricao: 'Arroz, frango grelhado e legumes + salada verde',
          preco: 20.00,
          imagem: 'salmao.jpg'
        },
      ]
    },
    {
      id: 6,
      nome: 'Sábado',
      itens: [
        {
          id: 601,
          nome: 'Strogonoff de frango',
          descricao: 'Strogonoff de frango com arroz branco e batata palha',
          preco: 22.00,
          imagem: 'risoto-camarao.jpg',
          destaque: true
        },

      ]
    },
    {
      id: 7,
      nome: 'Domingo',
      itens: [
        {
          id: 701,
          nome: 'Feijoada completa',
          descricao: 'Feijoada completa com arroz branco , farofa, couve ',
          preco: 25.00,
          imagem: 'risoto-camarao.jpg',
          destaque: true
        },
        {
          id: 702,
          nome: 'marmita fitness',
          descricao: 'Arroz, frango grelhado e legumes no vapor',
          preco: 20.00,
          imagem: 'risoto-camarao.jpg'
        },

      ]
    },
  ]
};

export default menuData;
