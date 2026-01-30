import prisma from '@/app/libs/prismadb';

interface IParams {
    listingId?: string;
    userId?: string;
    authorId?: string;
}

export default async function getReservations(params: IParams) {
    const { listingId, userId, authorId } = params;
    try {
        const query: any = {};
        if (listingId) {
            query.listingId = listingId; // Adjusted to match your Reservation model
        }
        if (userId) {
            query.userId = userId; // This is fine
        }
        if (authorId) {
            // Assuming you want to filter by reservations associated with listings by a specific user
            query.listing = { userId: authorId };
        }

        const reservations = await prisma.reservation.findMany({
            where: query,
            include: {
                listing: true,
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        // Return the raw data
        return reservations; // Return as is, without wrapping in NextResponse.json
    }catch (error:any) {
        throw new Error(error)
    }
}
