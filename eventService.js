class EventService {

    constructor(notificationService) {
        this.notificationService = notificationService;
    }

    async register(user, event) {

        if (!user || !event) {
            throw new Error('Invalid input');
        }

        if (event.seats > 0) {

            event.seats--;

            await this.notificationService.sendEmail(user.email);

            await this.notificationService.sendSMS(user.phone);

            event.users.push(user);

            return 'registered';

        } else {

            event.waitlist.push(user);

            return 'waitlist';

        }

    }

}