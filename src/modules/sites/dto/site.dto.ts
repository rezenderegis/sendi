import { IsBoolean, IsOptional, IsString, Matches, MaxLength, MinLength, ValidateIf } from 'class-validator';

export class CreateSiteDto {
  @IsString()
  @MinLength(1)
  @MaxLength(120)
  name: string;

  @IsString()
  @Matches(/^[a-z0-9]+(-[a-z0-9]+)*$/, { message: 'slug deve conter só letras minúsculas, números e hífen' })
  slug: string;

  @IsString()
  content: string;
}

export class GenerateSiteHtmlDto {
  @IsString()
  @MinLength(5)
  @MaxLength(2000)
  prompt: string;

  @IsOptional()
  @IsString()
  currentHtml?: string;
}

export class UpdateSiteDto {
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(120)
  name?: string;

  @IsOptional()
  @IsString()
  content?: string;
}

export class UpdateSiteAdminDto {
  @IsOptional()
  @ValidateIf((_, v) => v !== null)
  @IsString()
  domain?: string | null;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  // Permite ao admin da plataforma editar o HTML de qualquer site — usado
  // pelos comandos site:baixar / site:enviar do sendi-web.
  @IsOptional()
  @IsString()
  content?: string;
}
