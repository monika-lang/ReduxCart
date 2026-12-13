import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "@/state/store.js";
import { addItem, clear, removeItem, type CartItem } from "@/state/cartSlice.js";
import { da } from "zod/locales";
import { useForm, type SubmitHandler } from "react-hook-form";

const CartPage = () => {
    const { items, wholePrice } = useSelector((state: RootState) => state.cart);
    const dispatch = useDispatch<AppDispatch>();

    const { register, handleSubmit, reset, formState: { errors } } = useForm<CartItem>();

    const onSubmit: SubmitHandler<CartItem> = async (data: CartItem) => {
        dispatch(addItem(data));
        reset();
    }

    return (
        <div className="flex flex-col items-center gap-3">
            <h2>Whole Price: {wholePrice}</h2>
                <div className="flex flex-col grow">
                    <form className="flex flex-col items-center justify-center gap-6" onSubmit={handleSubmit(onSubmit)}>
                        <div className="flex flex-col w-100">
                            <label htmlFor="firstName" className="text-xs">Product name:</label>
                            <input type="text" className="p-2 border-2 border-blue-500 rounded-2xl" {...register("name", {
                                required: "Field must not be empty."
                            })} />
                            {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
                        </div>
                        <div className="flex flex-col w-100">
                            <label htmlFor="price" className="text-xs">Price:</label>
                            <input type="number" className="p-2 border-2 border-blue-500 rounded-2xl" {...register("price", {
                                valueAsNumber: true
                            })} />
                            {errors.price && <p className="text-red-500 text-xs">{errors.price.message}</p>}
                        </div>
                        <button type="submit" className="border p-2 rounded-2xl bg-blue-500 text-white">Submit</button>
                    </form>
                </div>
                <div className="grid grid-cols-5 gap-4 m-2 grow-2">
                    {items && items.map((data, index) => {
                        return (
                            <div key={index} className="border-2 rounded border-blue-500 w-40 flex flex-col justify-between p-2">
                                <div className="flex flex-col">
                                    <p className="font-bold text-xl">{data.name}</p>
                                    <p className="font-light text-xs">Price: {data.price}</p>
                                </div>
                                <button className="rounded border-red-500 bg-red-500 text-white hover:bg-red-600 focus:bg-red-700   cursor-pointer" onClick={() => dispatch(removeItem(index))}>REMOVE</button>
                            </div>
                        );
                    }
                    )}
                </div>
                <button className="border pl-12.5 pr-12.5 pt-5 pb-5 rounded-2xl bg-red-500 text-white cursor-pointer" onClick={() => dispatch(clear())}>CLEAR</button>
            </div>
    )
}

export default CartPage;