import React from 'react'
import { useNavigation } from 'react-router-dom'
import Preloader from './Preloader';

function RouteLoader() {
  const navigation = useNavigation();
  return navigation == "loading" ? <Preloader /> : null;
}

export default RouteLoader
