// Базовий прототип користувача
const userPrototype = {
    isUser: true,
    role: 'користувач',

    init(name, age) {
        this.name = name || 'Без імені';
        this.age = age || 0;
        return this;
    },

    greet() {
        return `Привіт, мене звати ${this.name}, мені ${this.age} років.`;
    },

    getRole() {
        return `Роль: ${this.role}`;
    },

    clone() {
        const clone = Object.create(Object.getPrototypeOf(this));
        Object.assign(clone, this);
        return clone;
    }
};

// Розширений прототип для адміністратора
const adminPrototype = Object.create(userPrototype);
adminPrototype.role = 'адміністратор';
adminPrototype.isAdmin = true;
adminPrototype.permissions = ['create', 'read', 'update', 'delete'];
adminPrototype.greet = function() {
    return `Вітаю, я ${this.name}, ${this.role} системи.`;
};
adminPrototype.showPermissions = function() {
    return `Дозволи: ${this.permissions.join(', ')}`;
};

// Прототип для модератора
const moderatorPrototype = Object.create(userPrototype);
moderatorPrototype.role = 'модератор';
moderatorPrototype.permissions = ['read', 'update'];
moderatorPrototype.greet = function() {
    return `Привіт, я ${this.name}, ${this.role} цього ресурсу.`;
};

export { userPrototype, adminPrototype, moderatorPrototype };