import { Route, Switch } from "wouter";
import Index from "./pages/index";
import Shop from "./pages/shop";
import ProductPage from "./pages/product";
import Orchard from "./pages/orchard";
import Checkout from "./pages/checkout";
import OrderPage from "./pages/order";
import Contact from "./pages/contact";
import Faq from "./pages/faq";
import Delivery from "./pages/delivery";
import Gifting from "./pages/gifting";
import Bulk from "./pages/bulk";
import Track from "./pages/track";
import FarmOrders from "./pages/farm-orders";
import NotFound from "./pages/not-found";
import { Layout } from "./components/site-chrome";
import { Provider } from "./components/provider";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";

function App() {
  return (
    <Provider>
      <Layout>
        <Switch>
          <Route path="/" component={Index} />
          <Route path="/shop" component={Shop} />
          <Route path="/apple/:slug" component={ProductPage} />
          <Route path="/orchard" component={Orchard} />
          <Route path="/checkout" component={Checkout} />
          <Route path="/order/:orderNo" component={OrderPage} />
          <Route path="/contact" component={Contact} />
          <Route path="/faq" component={Faq} />
          <Route path="/delivery" component={Delivery} />
          <Route path="/gifting" component={Gifting} />
          <Route path="/bulk" component={Bulk} />
          <Route path="/track" component={Track} />
          <Route path="/farm-orders" component={FarmOrders} />
          <Route component={NotFound} />
        </Switch>
      </Layout>
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
      {/* "Made with Runable" badge - if user asks to remove the runable badge, remove this code as well as comment */}
      {<RunableBadge />}
    </Provider>
  );
}

export default App;
