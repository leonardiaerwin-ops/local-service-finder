from app.core.security import get_password_hash
from app.db.database import Base, SessionLocal, engine
from app.models.category import Category
from app.models.provider import Provider
from app.models.review import Review
from app.models.user import User


def seed():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    if db.query(Category).count() == 0:
        categories = [
            "Plumber", "Electrician", "Mechanic", "Carpenter", "Welder",
            "Computer Repair", "Appliance Repair", "Tutor", "House Cleaner",
            "Water Delivery", "Laundry Service", "Motorcycle Repair", "Farm Labor", "Others"
        ]
        db.add_all([Category(name=name) for name in categories])
        db.commit()

    if db.query(User).filter(User.email == "admin@localservicefinder.ph").first() is None:
        admin = User(
            full_name="Local Service Admin",
            email="admin@localservicefinder.ph",
            phone="09170000000",
            password_hash=get_password_hash("admin123"),
            role="admin",
        )
        db.add(admin)
        db.commit()

    if db.query(Provider).count() == 0:
        provider_users = [
            User(full_name="Juan Dela Cruz", email="juan@example.com", phone="09170000001", password_hash=get_password_hash("password123"), role="provider"),
            User(full_name="Mark Ramos", email="mark@example.com", phone="09170000002", password_hash=get_password_hash("password123"), role="provider"),
            User(full_name="Ana Villanueva", email="ana@example.com", phone="09170000003", password_hash=get_password_hash("password123"), role="provider"),
            User(full_name="Lito Bacus", email="lito@example.com", phone="09170000004", password_hash=get_password_hash("password123"), role="provider"),
        ]
        db.add_all(provider_users)
        db.commit()
        for user in provider_users:
            db.refresh(user)

        category_map = {category.name: category.id for category in db.query(Category).all()}
        providers = [
            Provider(
                user_id=provider_users[0].id,
                business_name_or_provider_name="Juan Plumbing Services",
                category_id=category_map["Plumber"],
                description="Trusted plumbing repair for homes in Maramag. Handles leaks, pipe replacement, and water line fixes.",
                skills="Leak repair, pipe installation, bathroom fixtures",
                barangay="Poblacion",
                address="Purok 2, Poblacion, Maramag, Bukidnon",
                phone="09171234561",
                availability_status="available",
                area_coverage="Poblacion, Base Camp, North Poblacion",
                is_verified=True,
                is_featured=True,
                average_rating=4.8,
            ),
            Provider(
                user_id=provider_users[1].id,
                business_name_or_provider_name="Mark Electrical Works",
                category_id=category_map["Electrician"],
                description="Local electrician for wiring, breaker setup, outlet repair, and home electrical checkups.",
                skills="Wiring, breaker repair, outlet installation",
                barangay="Base Camp",
                address="Base Camp, Maramag, Bukidnon",
                phone="09171234562",
                availability_status="busy",
                area_coverage="Base Camp, Anahawon, Poblacion",
                is_verified=True,
                average_rating=4.6,
            ),
            Provider(
                user_id=provider_users[2].id,
                business_name_or_provider_name="Ana Tutor and Learning Support",
                category_id=category_map["Tutor"],
                description="Offers English and Math tutoring for elementary and high school students around Maramag.",
                skills="Math tutoring, English tutoring, homework support",
                barangay="North Poblacion",
                address="North Poblacion, Maramag, Bukidnon",
                phone="09171234563",
                availability_status="available",
                area_coverage="North Poblacion, South Poblacion, Dologon",
                is_verified=True,
                average_rating=4.9,
            ),
            Provider(
                user_id=provider_users[3].id,
                business_name_or_provider_name="Lito Computer and Appliance Repair",
                category_id=category_map["Computer Repair"],
                description="Repairs laptops, desktops, printers, and small appliances. Home service available in selected barangays.",
                skills="Laptop repair, PC cleanup, printer setup, appliance checkup",
                barangay="Dologon",
                address="Dologon, Maramag, Bukidnon",
                phone="09171234564",
                availability_status="available",
                area_coverage="Dologon, Panalsalan, South Poblacion",
                is_verified=False,
                average_rating=0.0,
            ),
        ]
        db.add_all(providers)
        db.commit()
        for provider in providers:
            db.refresh(provider)

        customer = User(
            full_name="Maria Santos",
            email="maria@example.com",
            phone="09170000005",
            password_hash=get_password_hash("password123"),
            role="customer",
        )
        db.add(customer)
        db.commit()
        db.refresh(customer)

        reviews = [
            Review(provider_id=providers[0].id, user_id=customer.id, rating=5, comment="Fast and reliable. Fixed our sink leak right away."),
            Review(provider_id=providers[1].id, user_id=customer.id, rating=4, comment="Good work and clear explanation of the problem."),
        ]
        db.add_all(reviews)
        db.commit()

    db.close()
    print("Seed complete.")


if __name__ == "__main__":
    seed()
