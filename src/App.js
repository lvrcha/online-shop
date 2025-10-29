import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Items from "./components/Items";
import Categories from "./components/Categories";
import ShowFullItem from "./components/ShowFullItem";

class App extends React.Component{
  constructor(props) {
    super(props)
    this.state = {
      orders: [],
      currentItems: [],
      items: [
        {
          id: 1,
          title: 'Ваза для цветов',
          img: 'black-vase.jpg',
          desc: 'Черная ваза, выполненная из хрусталя, станет необычным украшением для каждого дома',
          category: 'decor',
          price: '24.99'
        },
        {
          id: 2,
          title: 'Кухонный ковер',
          img: 'geometric-carpet.jpg',
          desc: 'Ковер с геометрическим узором придаст свежесть и строгость любой кухне',
          category: 'carpets',
          price: '44.99'
        },
        {
          id: 3,
          title: 'Бабушкин ковер',
          img: 'granny-carpet.jpg',
          desc: 'Искусственно состаренный ковер подарит уют каждой комнате, в которой будет расположен',
          category: 'carpets',
          price: '49.99'
        },
        {
          id: 4,
          title: 'Вельветовый диван',
          img: 'green-sofa.jpg',
          desc: 'Мягкий диван в ретро-стиле обеспечит самые теплые и удобные вечера даже зимой',
          category: 'sofas',
          price: '79.99'
        },
        {
          id: 5,
          title: 'Терракотовое кресло',
          img: 'red-armchair.jpg',
          desc: 'Деревянное терракотовое кресло станет ярким акцентом и приятным дополнением в Вашей гостиной',
          category: 'armchairs',
          price: '39.99'
        },
        {
          id: 6,
          title: 'Лампа-донат',
          img: 'red-lamp.jpg',
          desc: 'Лампа, выполненная в ретро-стиле, наполнит комнату теплом и ностальгией для приятного вечера',
          category: 'decor',
          price: '19.99'
        },
      ],
      showFullItem: false,
      fullItem: {}
    }
    this.state.currentItems=this.state.items
    this.addToOrder = this.addToOrder.bind(this)
    this.deleteOrder = this.deleteOrder.bind(this)
    this.chooseCategory = this.chooseCategory.bind(this)
    this.onShowItem = this.onShowItem.bind(this)
  }
  render() {
    return (
      <div className='wrapper'>
        <Header orders={this.state.orders} onDelete={this.deleteOrder} />
        <Categories chooseCategory={this.chooseCategory} />
        <Items onShowItem={this.onShowItem} items={this.state.currentItems} onAdd={this.addToOrder} />
        
        {this.state.showFullItem && <ShowFullItem onShowItem={this.onShowItem} onAdd={this.addToOrder} item={this.state.fullItem}/>}
        <Footer />
      </div>
    )
  }

  onShowItem(item) {
    this.setState({fullItem: item})
    this.setState({showFullItem: !this.state.showFullItem})
  }

  chooseCategory(category) {
    if(category === 'all') {
      this.setState({currentItems: this.state.items})
      return
    }
    this.setState({
      currentItems: this.state.items.filter(el => el.category === category)
    })
  }

  deleteOrder(id) {
    this.setState({orders: this.state.orders.filter(el => el.id !== id) })
  }

  addToOrder(item) {
    let isInArray = false
    this.state.orders.forEach(el => {
      if(el.id === item.id)
        isInArray = true
    })
    if(!isInArray)
      this.setState({ orders: [...this.state.orders, item]})
  }
}

export default App;
