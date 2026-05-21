class NotificationService {

    async sendEmail(email) {
        console.log(email);
    }

    async sendSMS(phone) {
        console.log(phone);
    }

}

class EventService {

    async register(user, event) {
                if (!user || !event) {
            throw new Error('Invalid input');
        }
        
        const notificationService = new NotificationService();

        if (event.seats > 0) {

            event.seats--;

            await notificationService.sendEmail(user.email);

            await notificationService.sendSMS(user.phone);

            event.users.push(user);

            return 'registered';

        } else {

            event.waitlist.push(user);

            return 'waitlist';

        }

    }

}