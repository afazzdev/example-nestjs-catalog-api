import { Min } from "class-validator";
import { Category } from "src/category/entities/category.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Item {
	@PrimaryGeneratedColumn()
	id: number;

	@Column({
		unique: true,
		nullable: false,
	})
	title: string;

	@ManyToOne(() => Category, (category) => category.items)
	category: Category;

	@Column()
	categoryId: number;

	@Column() // min 0
	@Min(0)
	price: number;

	@Column() // default true
	isAvailable: boolean;
}
