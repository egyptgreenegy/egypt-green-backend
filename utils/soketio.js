
import { Server } from 'socket.io';
import { setIo } from './socketInstance.js';
import Driver from '../driver/model/driver.model.js';
import DriverOrders from '../driver/model/driverOrders.model.js';
import User from '../user/model/user.model.js';
const initSocket = async (httpServer)=>{
    const io = new Server(httpServer , {
        cors: {
            origin: "*", // Your frontend URL
            methods: ["GET", "POST"],
            allowedHeaders: ["Content-Type"],
            credentials: true
        }
    });
    io.on('connection',(socket)=>{
        console.log(`Client connected: ${socket.id}`);
        socket.on('disconnect', () => {
            console.log(`Client disconnected: ${socket.id}`);
        });
        socket.on('join' , async(data) => {
            data = JSON.parse(data);
            const driver =await Driver.findByIdAndUpdate(data.driverId , {socketId:socket.id} , {new:true});
            console.log('driver joined' , socket.id);
            
        })
        socket.on('customerJoin' , async(data) => {
            data = JSON.parse(data);
            const user = await User.findByIdAndUpdate(data.userId , {socketId:socket.id} , {new:true});
        });
        socket.on('trackingOrder' , async(data)=>{
            data = JSON.parse(data);
            const order = await DriverOrders.findOne({order:data.OrderId}).populate({
                path:'order',
                populate:[
                    {
                        path:'shippingAddress',
                    },
                    {
                        path:'user',
                    }
                ]                
            }).populate('driver');
            const driverLocation = order.driver.location;
            const status = order.status;
            const orderLocation = order.order.shippingAddress.location;
            const myStream = DriverOrders.watch();
            myStream.on('change' , async (change)=>{
                if(change.operationType === 'update'){
                    const order = await DriverOrders.findById(change.documentKey._id).populate({ path:'order',populate:{path:'shippingAddress'} }).populate('driver');
                    const driverLocation = order.driver.location;
                    const status = order.status;
                    const orderLocation = order.order.shippingAddress.location;
                    io.to(order.order.user.socketId).emit('orderStream' , {
                        driverLocation ,
                        status ,
                        orderLocation
                    })
                }
            }
            )
            io.to(order.order.user.socketId).emit('orderStream' , {
                driverLocation ,
                status ,
                orderLocation
            })
        })
        socket.on('driverLocation',async (data)=>{
            data = JSON.parse(data)
            const driver = await Driver.findById(data.driverId);
            console.log('driver location updated');
            if(driver){
                driver.location = {
                    type:"Point",
                    coordinates:[data.lng,data.lat]
                }
                await driver.save();
            }
        });
        socket.on('driverOrderLocation' , async (data)=>{
            data = JSON.parse(data);
            const driverOrder = await DriverOrders.findById(data.driverOrderId).populate('driver');
            const driverLocation = driverOrder.driver.location;
            const status = driverOrder.status;
            const myStream = DriverOrders.watch();
            myStream.on('change' , async (change)=>{
                if(change.operationType === 'update'){
                    const driverOrder = await DriverOrders.findById(change.documentKey._id).populate('driver');
                    const driverLocation = driverOrder.driver.location;
                    const status = driverOrder.status;
                    io.to(driverOrder.driver.socketId).emit('driverOrderStream' , {
                        driverLocation ,
                        status
                    })
                }
            })
            io.to(driverOrder.driver.socketId).emit('driverOrderStream' , {
                driverLocation ,
                status
            })
        })
    });
    setIo(io);
    return io;
}
export default initSocket;