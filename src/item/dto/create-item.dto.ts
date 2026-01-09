import { IsBoolean, IsEnum, IsString, Min } from "class-validator";

const Category = {
	ELECTRONICS: 'ELECTRONICS',
	CLOTHING: 'CLOTHING',
	FOOD: 'FOOD'
} as const
export type Category = typeof Category[keyof typeof Category]

export class CreateItemDto {
	@IsString()
	title: string;

	@IsString()
	@IsEnum(Category)
	category: Category;

	@Min(0)
	price: number;

	@IsBoolean()
	isAvailable?: boolean = true
}
