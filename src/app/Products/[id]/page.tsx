import AddBtn from '@/app/_components/AddBtn/AddBtn';
import WishlistButton from '@/app/_components/buttonWishlist/WishlistButton';
import { getProductDetails } from '@/api/ProductDetails.api';

type Props = {
    params: Promise<{ id: string }>
}

export default async function ProductDetails({ params }: Props) {
    let { id } = await params;

    let data = await getProductDetails(id);

    if (!data) {
        return <p>Product not found</p>;
    }

    return (
        <div className="container mx-auto w-[80%] flex gap-8 py-6 mt-12">
            
            <div className="w-1/4">
                <img 
                    src={data.imageCover} 
                    alt={data.title} 
                    className="w-full rounded-md shadow-md" 
                />
            </div>

            <div className="w-3/4">

                <div className="p-2">

                    {/* العنوان + القلب */}
                    <div className="flex items-center gap-4">
                        <h2 className="text-3xl font-bold">
                            {data.title}
                        </h2>

                        <WishlistButton productId={data._id} />
                    </div>

                    <p className="text-gray-600 whitespace-pre-line">
                        {data.description}
                    </p>

                    <h3 className="text-xl font-semibold text-gray-800">
                        {data.category?.name}
                    </h3>

                    <p className="text-2xl font-extrabold text-amber-600">
                        {data.price} EGP
                    </p>

                </div>

                <AddBtn id={data._id} />

            </div>
        </div>
    );
}
