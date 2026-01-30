import EmptyState from "../components/EmptyState";
import ClientOnly from "../components/ClientOnly";
import getCurrentUser from "../actions/getCurrentUser";
import getFavoriteListings from "../actions/getFavoriteListings";
import FavoritesClient from "./FavoritesClient";
const FavoritePage = async() => {
    const listingsFavorite = await getFavoriteListings();
    const currentUser = await getCurrentUser();
    if(listingsFavorite.length === 0){
  return (
    <ClientOnly>
        <EmptyState
        title="No favorites found"
        subtitle="Looks like you have no favorite listing."
        />
    </ClientOnly>
  )
}
    return(
        <ClientOnly>
            <FavoritesClient
            listings={listingsFavorite}
            currentUser={currentUser}
            />
        </ClientOnly>
    )

}

export default FavoritePage